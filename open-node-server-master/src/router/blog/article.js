/*
 * @Description: 博客文章路由
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-04-15 14:29:31
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-04-07
 * @FilePath: \Backstage\Server\src\router\blog\article.js
 */
const createSql = require('../../utils/sql');
const express = require('express');
const db = require('../../utils/connDB');
const router = express.Router();
const Excel = require('exceljs');
const { verifyToken } = require('../../utils/handleToken');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const { handleError } = require('../../utils/common.js');

// 构建文章列表查询条件和参数
function buildArticleQuery(req) {
  const { page = 1, size = 10, title, type, game, label, isUnPage = true } = req.query;
  const p = parseInt(page);
  const s = parseInt(size);
  const offset = (p - 1) * s;
  const conditions = [];
  const params = [];

  if (title) {
    conditions.push('title LIKE ?');
    params.push(`%${title}%`);
  }
  if (game) {
    conditions.push('game = ?');
    params.push(game);
  }
  if (type) {
    conditions.push('type = ?');
    params.push(type);
  }
  if (label) {
    conditions.push('labels LIKE ?');
    params.push(`%${label}%`);
  }
  conditions.push('delFlag = 0');

  const whereClause = conditions.join(' AND ');

  let sql = `SELECT id, title, subTitle, cover, createTime, updateTime, type, game, labels, isPreview, readCount, shareCount, (SELECT COUNT(*) FROM comment WHERE type = 1 AND isCheck = 1 AND articleId = article.id) as commentCount FROM article WHERE ${whereClause}`;
  let lensql = `SELECT count('id') as total FROM article WHERE ${whereClause}`;

  if (!isUnPage || isUnPage === 'false') {
    sql += ' ORDER BY id DESC';
  } else {
    sql += ' ORDER BY id DESC LIMIT ? OFFSET ?';
    params.push(s, offset);
  }

  return { sql, lensql, params };
}

// 获取文章列表
router.get('/list', async (req, res) => {
  try {
    const { sql, lensql, params } = buildArticleQuery(req);
    const lenRes = await db.queryAsync(lensql, params.filter(p => !Number.isInteger(p) || p < 10000));
    const total = lenRes.results[0]['total'];
    const ress = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: ress.results,
      total: total,
      msg: '获取成功'
    });
  } catch (error) {
    res.send({
      code: 200,
      data: null,
      msg: '500 error=' + error
    });
  }
});

// 获取文章详情
router.get('/detail/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const ress = await db.queryAsync('SELECT * FROM article WHERE id = ?', [id]);
    const commentCountRes = await db.queryAsync('SELECT * FROM comment WHERE 1=1 AND isCheck = 1 AND type = 1 AND articleId = ?', [id]);
    let result = ress.results[0];
    result.commentCount = commentCountRes.results.length;
    db.queryAsync('UPDATE article SET readCount = readCount + 1 WHERE id = ?', [id]).catch(() => {});
    res.send({
      code: 200,
      data: result,
      msg: '获取成功'
    });
  } catch (error) {
    res.send({
      code: 200,
      data: null,
      msg: '500 error=' + error
    });
  }
});

// 更新评论次数
router.put('/commentCount', async (req, res) => {
  const { id } = req.body;
  try {
    await db.queryAsync('UPDATE article SET commentCount = commentCount + 1 WHERE id = ?', [id]);
    res.send({
      code: 200,
      data: null,
      msg: '更新成功'
    });
  } catch (error) {
    res.send({
      code: 200,
      data: null,
      msg: '500 error=' + error
    });
  }
});

// 获取访问量 TOP的文章
router.get('/topRead', async (req, res) => {
  const { size = 3 } = req.query;
  try {
    const ress = await db.queryAsync(
      'SELECT id, title, cover, readCount, createTime FROM article WHERE delFlag = 0 ORDER BY readCount DESC LIMIT ?',
      [parseInt(size)]
    );
    res.send({
      code: 200,
      data: ress.results,
      msg: '获取成功'
    });
  } catch (error) {
    res.send({
      code: 200,
      data: null,
      msg: '500 error=' + error
    });
  }
});

// 更新分享次数
router.put('/shareCount', async (req, res) => {
  const { id } = req.body;
  try {
    await db.queryAsync('UPDATE article SET shareCount = shareCount + 1 WHERE id = ?', [id]);
    const shareCountRes = await db.queryAsync('SELECT shareCount FROM article WHERE id = ?', [id]);
    res.send({
      code: 200,
      data: shareCountRes.results[0].shareCount,
      msg: '更新成功'
    });
  } catch (error) {
    res.send({
      code: 200,
      data: null,
      msg: '500 error=' + error
    });
  }
});

// 新增文章
router.post('/add', async (req, res) => {
  const token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');

    let { title, subTitle, cover, content, type, isPreview, labels, game = 0 } = req.body;
    type = type || 0;
    isPreview = isPreview || 0;
    if (!title || !title.trim()) {
      throw new Error('标题不能为空');
    }
    if (!content || !content.trim()) {
      throw new Error('内容不能为空');
    }

    // 安全处理：防止SQL注入
    title = title.replace(/'/g, "''");
    subTitle = subTitle ? subTitle.replace(/'/g, "''") : '';
    labels = labels ? labels.replace(/'/g, "''") : '';

    let sql = createSql
      .insert('article')
      .value({
        title,
        subTitle,
        cover,
        content: encodeURIComponent(content),
        type,
        createTime: new Date(),
        updateTime: new Date(),
        status: 1,
        delFlag: 0,
        isPreview,
        labels,
        game,
        readCount: 0,
        shareCount: 0
      })
      .end();

    await db.queryAsync(sql, []);
    res.send({
      code: 200,
      data: null,
      msg: '新增成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 修改文章
router.put('/edit', async (req, res) => {
  const token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');

    let { id, title, subTitle, cover, content, type, isPreview, labels, game } = req.body;
    type = type || 0;
    isPreview = isPreview || 0;
    if (!id) {
      throw new Error('文章ID不能为空');
    }
    if (!title || !title.trim()) {
      throw new Error('标题不能为空');
    }
    if (!content || !content.trim()) {
      throw new Error('内容不能为空');
    }

    // 安全处理：防止SQL注入
    title = title.replace(/'/g, "''");
    subTitle = subTitle ? subTitle.replace(/'/g, "''") : '';
    labels = labels ? labels.replace(/'/g, "''") : '';

    let data = {
      title,
      subTitle,
      cover,
      content: encodeURIComponent(content),
      type,
      isPreview,
      labels,
      game,
      updateTime: new Date()
    };

    const sql = createSql
      .update('article')
      .set(data)
      .where('id=' + parseInt(id))
      .build();

    await db.queryAsync(sql, []);
    res.send({
      code: 200,
      data: null,
      msg: '修改成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除文章
router.delete('/del/:id', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { id } = req.params;
    await db.queryAsync('UPDATE article SET delFlag = 1 WHERE id = ?', [id]);
    res.send({
      code: 200,
      data: null,
      msg: '删除成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 预览文章 html
router.get('/preview/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const ress = await db.queryAsync('SELECT content FROM article WHERE id = ?', [id]);
    let content = ress.results[0].content;
    content = decodeURIComponent(content);
    let reg = /<!DOCTYPE html>.*<\/html>/s;
    let reg2 = /<html>.*<\/html>/s;
    content = content.replace(/&#39;/g, "'");
    content = content.replace(/&gt;/g, '>');
    content = content.replace(/&lt;/g, '<');
    content = content.replace(/&#39;/g, "'");

    let htmlstr = content.match(reg) ? content.match(reg)[0] : '';
    if (!htmlstr) htmlstr = content.match(reg2) ? content.match(reg2)[0] : '';
    if (!htmlstr)
      htmlstr = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Document</title>
        </head>
        <body style="display: flex; justify-content: center; align-items: center; height: 100vh">
          <p>内容阅览出错咯， 请联系博主</p>
        </body>
      </html>
      `;

    let pathstr = path.resolve(__dirname, '../../../public/html/preview.html');
    fs.readFile(pathstr, 'utf8', (err, data) => {
      if (err) {
        fs.mkdirSync(path.resolve(__dirname, '../../../public/html'), { recursive: true });
      }
      fs.writeFile(pathstr, htmlstr, 'utf8', err => {
        if (err) {
          return res.send({
            code: 500,
            data: null,
            msg: '500 error writeFile =' + err
          });
        }
        // 使用相对路径代替硬编码IP
        const url = '/html/preview.html';
        res.send({
          code: 200,
          data: url,
          msg: '预览成功'
        });
      });
    });
  } catch (error) {
    res.send({
      code: 500,
      data: null,
      msg: '500 try catch =' + error
    });
  }
});

module.exports = router;
