/*
 * @Description: 评论/留言路由（参数化查询版本）
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-13 19:33:14
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-04-07
 * @FilePath: \Backstage\Server\src\router\comment.js
 */
const createSql = require('../utils/sql');
const express = require('express');
const db = require('../utils/connDB');
const router = express.Router();
const { getOS, getBrowserName, getCityByIp, handleError } = require('../utils/common');
const { verifyToken } = require('../utils/handleToken');
const moment = require('moment');
const { sendEmail } = require('../utils/email');

// 获取后台留言评论列表
router.get('/list', async (req, res) => {
  let { page = 1, size = 5, comment, type, isAll = false, isCheck = 0 } = req.query;
  page = parseInt(page);
  size = parseInt(size);
  let offset = (page - 1) * size;

  const conditions = ["pId = '0'"];
  const params = [];

  if (isCheck != 0) {
    conditions.push('isCheck = ?');
    params.push(parseInt(isCheck));
  }
  if (!isAll) {
    conditions.push('isPrivacy = 0');
  }
  if (type == 1) {
    conditions.push('type = 1');
  } else {
    conditions.push('type = 0');
  }
  if (comment) {
    conditions.push('comment LIKE ?');
    params.push(`%${comment}%`);
  }

  const whereClause = conditions.join(' AND ');
  try {
    const lenResult = await db.queryAsync(`SELECT count(*) as total FROM comment WHERE ${whereClause}`, params);
    const result = await db.queryAsync(`SELECT * FROM comment WHERE ${whereClause} ORDER BY time DESC LIMIT ? OFFSET ?`, [...params, size, offset]);

    // 获取子评论
    if (result.results.length > 0) {
      const parentIds = result.results.map(item => item.id);
      const childConditions = [isCheck != 0 ? 'isCheck = ' + parseInt(isCheck) : '1=1'];
      if (!isAll) childConditions.push('isPrivacy = 0');
      childConditions.push(`pId IN (${parentIds.map(() => '?').join(',')})`);
      const childParams = [...parentIds];
      const result2 = await db.queryAsync(`SELECT * FROM comment WHERE ${childConditions.join(' AND ')}`, childParams);
      const data = [...result.results, ...result2.results];
      res.send({ code: 200, data, msg: 'success', total: lenResult.results[0].total });
    } else {
      res.send({ code: 200, data: result.results, msg: 'success', total: lenResult.results[0].total });
    }
  } catch (error) {
    res.send({ code: 200, data: [], msg: '500 error=' + error, total: 0 });
  }
});

// 获取弹幕列表
router.get('/danmu', async (req, res) => {
  try {
    const result = await db.queryAsync(
      'SELECT id, qq, comment, likeCount FROM comment WHERE isCheck = 1 AND type = 0 ORDER BY time DESC'
    );
    res.send({ code: 200, data: result.results, msg: 'success' });
  } catch (error) {
    res.send({ code: 200, data: [], msg: '500 error=' + error, total: 0 });
  }
});

// 获取评论列表 blog
router.get('/list2', async (req, res) => {
  let { articleId, isCheck = 0, page = 1, size = 10 } = req.query;
  page = parseInt(page);
  size = parseInt(size);
  let offset = (page - 1) * size;

  const conditions = ["type = 1", "isPrivacy = 0", "pId = '0'"];
  const params = [];

  if (isCheck != 0) {
    conditions.push('isCheck = ?');
    params.push(parseInt(isCheck));
  }
  if (articleId) {
    conditions.push('articleId = ?');
    params.push(parseInt(articleId));
  }

  const whereClause = conditions.join(' AND ');
  try {
    const lenResult = await db.queryAsync(`SELECT count(*) as total FROM comment WHERE ${whereClause}`, params);
    const result = await db.queryAsync(`SELECT * FROM comment WHERE ${whereClause} ORDER BY time ASC LIMIT ? OFFSET ?`, [...params, size, offset]);

    if (result.results.length > 0) {
      const parentIds = result.results.map(item => item.id);
      const childConditions = ['type = 1', 'isPrivacy = 0'];
      if (isCheck != 0) childConditions.push('isCheck = ' + parseInt(isCheck));
      if (articleId) childConditions.push('articleId = ' + parseInt(articleId));
      childConditions.push(`pId IN (${parentIds.map(() => '?').join(',')})`);
      const result2 = await db.queryAsync(`SELECT * FROM comment WHERE ${childConditions.join(' AND ')}`, parentIds);
      const data = [...result.results, ...result2.results];
      res.send({ code: 200, data, msg: 'success', total: lenResult.results[0].total });
    } else {
      res.send({ code: 200, data: result.results, msg: 'success', total: lenResult.results[0].total });
    }
  } catch (error) {
    res.send({ code: 200, data: [], msg: '500 error=' + error, total: 0 });
  }
});

// 新增评论
router.post('/add', async (req, res) => {
  let { qq, nickName, comment, avatarUrl, email, websiteUrl, isPrivacy, isEmailFeekback, type = 0, pId = 0, toNickName, articleId, toId = 0 } = req.body;
  isPrivacy = isPrivacy * 1;
  isEmailFeekback = isEmailFeekback * 1;
  const os = getOS(req.headers['user-agent']);
  const browser = getBrowserName(req.headers['user-agent']);
  let ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'Unknown';
  if (ip.includes(':')) {
    ip = ip.includes(':') ? ip.split(':').slice(-1)[0] : ip;
  }
  let { address } = await getCityByIp(ip);
  let id = (type == 1 ? 'PL' : 'LY') + moment().format('YYYYMMDDHHmmss');

  let sql = createSql
    .insert('comment')
    .set({
      id, qq, nickName, comment, avatarUrl, email, websiteUrl,
      isPrivacy, isEmailFeekback, os, browser, type, pId, toId, toNickName,
      articleId, city: address, ip,
      time: moment().format('YYYY-MM-DD HH:mm:ss'),
      isCheck: 0
    })
    .end();
  try {
    await db.queryAsync(sql);
    res.send({ code: 200, data: null, msg: 'success' });

    // 邮件通知逻辑
    const notifyCallback = async (toEmail, path, isBack) => {
      if (!toEmail) return;
      const params = { to: toEmail, path, comment, username: nickName, isBack, isComment: type == 1 };
      sendEmail(params);
    };

    if (type == 1) {
      if (toId != 0 && toId != '') {
        const result2 = await db.queryAsync('SELECT * FROM comment WHERE id = ?', [toId]).catch(() => null);
        if (result2 && result2.results[0]?.isEmailFeekback == 1) {
          const toEmail = result2.results[0].email || result2.results[0].qq + '@qq.com';
          notifyCallback(toEmail, '/article/detail?id=' + articleId, true);
        }
      } else {
        notifyCallback('snows_l@163.com', '/article/detail?id=' + articleId, false);
      }
    } else {
      if (toId != 0 && toId != '') {
        const result2 = await db.queryAsync('SELECT * FROM comment WHERE id = ?', [toId]).catch(() => null);
        if (result2 && result2.results[0]?.isEmailFeekback == 1) {
          const toEmail = result2.results[0].email || result2.results[0].qq + '@qq.com';
          notifyCallback(toEmail, '/msg-board', true);
        }
      } else {
        notifyCallback('snows_l@163.com', '/msg-board', false);
      }
    }
  } catch (error) {
    res.send({ code: 500, data: null, msg: '500 error=' + error });
  }
});

// 编辑留言
router.put('/edit', (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    let { id, qq, nickName, comment, avatarUrl, email, websiteUrl, isPrivacy, isEmailFeekback } = req.body;
    isPrivacy = isPrivacy * 1;
    isEmailFeekback = isEmailFeekback * 1;
    let sql = createSql
      .update('comment')
      .set({ qq, nickName, comment, avatarUrl, email, websiteUrl, isPrivacy, isEmailFeekback })
      .where('id=' + parseInt(id))
      .end();
    db.queryAsync(sql)
      .then(() => { res.send({ code: 200, data: null, msg: 'success' }); })
      .catch(err => { handleError(res, err); });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除留言
router.delete('/del/:id', (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    let { id } = req.params;
    db.queryAsync('DELETE FROM comment WHERE id = ?', [id])
      .then(() => { res.send({ code: 200, data: null, msg: 'success' }); })
      .catch(err => { handleError(res, err); });
  } catch (error) {
    handleError(res, error);
  }
});

// 点赞
router.post('/like', async (req, res) => {
  let { id } = req.body;
  try {
    await db.queryAsync('UPDATE comment SET likeCount = likeCount + 1 WHERE id = ?', [id]);
    const result2 = await db.queryAsync('SELECT likeCount FROM comment WHERE id = ?', [id]);
    res.send({ code: 200, data: result2.results[0].likeCount, msg: 'success' });
  } catch (error) {
    handleError(res, error);
  }
});

// 审核留言
router.post('/audit', async (req, res) => {
  let { id } = req.body;
  try {
    await db.queryAsync('UPDATE comment SET isCheck = 1 WHERE id = ?', [id]);
    res.send({ code: 200, data: null, msg: 'success' });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
