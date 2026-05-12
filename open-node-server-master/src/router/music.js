/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-04-15 14:29:31
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-18 14:37:06
 * @FilePath: \Backstage\Server\src\router\music.js
 */
const express = require('express');
const db = require('../utils/connDB');
const router = express.Router();
const { verifyToken } = require('../utils/handleToken');
const Excel = require('exceljs');
const fs = require('fs');
const axios = require('axios');
const { handleError } = require('../utils/common.js');

// 获取音乐列表
router.get('/list', async (req, res) => {
  let { page = 1, size = 10, title, type, isUnPage = true } = req.query;
  page = Number(page) || 1;
  size = Number(size) || 10;
  let offset = (page - 1) * size;

  const conditions = [];
  const params = [];

  if (title) {
    conditions.push('title LIKE ?');
    params.push(`%${title}%`);
  }
  if (type) {
    conditions.push('type = ?');
    params.push(type);
  }

  const whereClause = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';

  let sql = `SELECT * FROM musics${whereClause}`;
  if (!isUnPage || isUnPage == 'false') {
    sql += ` ORDER BY id DESC LIMIT ? OFFSET ?`;
    params.push(Number(size), Number(offset));
  } else {
    sql += ` ORDER BY id DESC`;
  }

  let lensql = `SELECT count(id) as total FROM musics${whereClause}`;
  let lenParams = [...params];
  // 去掉 LIMIT/OFFSET 参数（如果有）
  if (!isUnPage || isUnPage == 'false') {
    lenParams = lenParams.slice(0, -2);
  }

  try {
    const lenRes = await db.queryAsync(lensql, lenParams);
    const total = lenRes.results[0]['total'];
    const ress = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: ress.results,
      total: total,
      msg: '获取成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 新增音乐
router.post('/add', async (req, res) => {
  const token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');

    const { title, artist, src, cover, remark, type } = req.body;
    const sql = `INSERT INTO musics (title, artist, src, cover, remark, cretor, type, create_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    const params = [title, artist, src, cover, remark, user.user_name, type, new Date()];
    const ress = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: null,
      msg: '新增成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 修改音乐
router.put('/edit', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { id, title, artist, src, cover, remark, type } = req.body;
    const sql = `UPDATE musics SET title = ?, artist = ?, src = ?, cover = ?, remark = ?, type = ?, update_time = ? WHERE id = ?`;
    const params = [title, artist, src, cover, remark, type, new Date(), id];
    const ress = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: null,
      msg: '修改成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除音乐
router.delete('/del/:id', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { id } = req.params;
    const sql = `DELETE from musics WHERE id = ?`;
    await db.queryAsync(sql, [id]);
    res.send({
      code: 200,
      data: null,
      msg: '删除成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 导出
router.get('/export', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    let { eDate, sDate, source, includePic } = req.query;

    const conditions = ['del_flag = ?'];
    const params = [0];

    if (eDate && sDate) {
      conditions.push('date >= ? AND date <= ?');
      params.push(sDate + '-01', eDate + '-28');
    }
    if (source) {
      conditions.push('source = ?');
      params.push(source);
    }

    const whereClause = ' WHERE ' + conditions.join(' AND ');
    let sql = `SELECT * FROM musics${whereClause} ORDER BY date DESC`;
    const dataRes = await db.queryAsync(sql, params);
    const data = dataRes.results;

    const dictSql = `SELECT * FROM sys_dict WHERE dictType = 'musics_source' AND pid <> 0 ORDER BY sort ASC`;
    const dictRes = await db.queryAsync(dictSql);
    const dictData = dictRes.results;

    // 处理字典
    data.forEach(item => {
      const dict = dictData.find(d => d.value === item.source);
      item.sourceStr = dict ? dict.label : '';
    });

    // 下载图片并保存到临时文件
    const downloadImage = async (url, filePath) => {
      const response = await axios.get(url, { responseType: 'arraybuffer' });
      fs.writeFileSync(filePath, response.data);
    };

    const workbook = new Excel.Workbook();
    const worksheet = workbook.addWorksheet('音乐明细');
    let baseTableTitle = [
      { header: '标题', key: 'title', width: 20 },
      { header: '月份', key: 'date', width: 12 },
      { header: '音乐金额（元）', key: 'money', width: 16 },
      { header: '就职于', key: 'source', width: 12 },
      { header: '备注', key: 'remark', width: 24 }
    ];
    if (includePic == 'true') {
      baseTableTitle.push({ header: '音乐截图', key: 'pic', width: 16 });
    }

    worksheet.columns = baseTableTitle;
    data.forEach((item) => {
      const rowData = worksheet.addRow([item.title, item.date, item.money, item.sourceStr, item.remark]);
      rowData.height = 50;
    });

    // 插入图片
    if (includePic == 'true') {
      for (let i = 0; i < data.length; i++) {
        const imageId = workbook.addImage({
          filename: '../public' + data[i].pic,
          extension: 'jpeg'
        });
        worksheet.addImage(imageId, `F${i + 2}:F${i + 2}`);
      }
    }

    const buffer = await workbook.xlsx.writeBuffer();
    const realName = encodeURI('音乐报表.xlsx', 'GBK').toString('iso8859-1');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + realName);
    res.send(buffer);
  } catch (error) {
    handleError(res, error);
  }
});

// 音乐代理播放 - 解决前端 audio 标签 CORS 问题
// 支持QQ音乐和网易云音乐
router.get('/proxy', async (req, res) => {
  try {
    const { url } = req.query;
    if (!url) {
      return res.status(400).send('Missing url parameter');
    }
    
    // 根据URL域名设置不同的Referer
    let referer = 'https://y.qq.com/'; // 默认QQ音乐
    if (url.includes('music.163.com') || url.includes('126.net')) {
      referer = 'https://music.163.com/';
    }
    
    const response = await axios.get(url, {
      responseType: 'stream',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Referer': referer
      },
      timeout: 15000
    });
    res.setHeader('Content-Type', response.headers['content-type'] || 'audio/mpeg');
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (response.headers['content-length']) {
      res.setHeader('Content-Length', response.headers['content-length']);
    }
    response.data.pipe(res);
  } catch (error) {
    res.status(500).send('Proxy error: ' + error.message);
  }
});

module.exports = router;
