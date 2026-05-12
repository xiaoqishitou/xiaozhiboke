/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-18 16:49:23
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-18 12:37:50
 * @FilePath: \Backstage\Server\src\router\blog\zone.js
 */
const { getOS, getBrowserName, getCityByIp, handleError } = require('../../utils/common');
const express = require('express');
const db = require('../../utils/connDB');
const router = express.Router();
const { verifyToken } = require('../../utils/handleToken');
const moment = require('moment');

/**
 *
 * 朋友圈以及 视频管理
 */

// 获取朋友圈列表
router.get('/list', async (req, res) => {
  try {
    let { page = 1, size = 10, text, startTime, endTime, type = 0 } = req.query;
    page = Number(page) || 1;
    size = Number(size) || 10;
    let offset = (page - 1) * size;

    const conditions = [];
    const params = [];

    conditions.push('status = ?');
    params.push(1);
    conditions.push('type = ?');
    params.push(type);

    if (text) {
      conditions.push('text LIKE ?');
      params.push(`%${text}%`);
    }
    if (startTime && endTime) {
      conditions.push('createTime BETWEEN ? AND ?');
      params.push(startTime, endTime);
    }

    const whereClause = ' WHERE ' + conditions.join(' AND ');

    const sqlCount = `SELECT COUNT(*) AS total FROM zone${whereClause}`;
    const sql = `SELECT * FROM zone${whereClause} ORDER BY createTime DESC LIMIT ? OFFSET ?`;

    const countRes = await db.queryAsync(sqlCount, params);
    const total = countRes.results[0].total;

    const dataRes = await db.queryAsync(sql, [...params, Number(size), Number(offset)]);
    res.send({
      code: 200,
      data: dataRes.results,
      total: total
    });
  } catch (err) {
    res.send({
      code: 200,
      data: [],
      total: 0,
      msg: '500 服务器错误'
    });
  }
});

// 新增朋友圈
router.post('/add', async (req, res) => {
  try {
    const token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');

    let { text, imgs, remark, type = 0 } = req.body;
    let ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'Unknown';
    if (ip.includes(':')) {
      ip = ip.includes(':') ? ip.split(':').slice(-1)[0] : ip;
    }
    let { address } = await getCityByIp(ip);
    const os = getOS(req.headers['user-agent']);
    const browser = getBrowserName(req.headers['user-agent']);

    let sql = `insert into zone (text, imgs, createTime, updateTime, city, remark, os, browser, status, type) values (?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`;
    let params = [text, imgs, moment().format('YYYY-MM-DD HH:mm:ss'), moment().format('YYYY-MM-DD HH:mm:ss'), address, remark, os, browser, type];
    await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: null,
      msg: '新增成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除朋友圈
router.delete('/del/:id', async (req, res) => {
  try {
    const token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');

    let { id } = req.params;
    let sql = `delete from zone where id = ?`;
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

// 编辑朋友圈
router.put('/edit', async (req, res) => {
  try {
    const token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');

    let { id, text, imgs, remark, type = 0 } = req.body;
    let sql = `update zone set text = ?, imgs = ?, remark = ?, type = ?, updateTime = ? where id = ?`;
    let params = [text, imgs, remark, type, moment().format('YYYY-MM-DD HH:mm:ss'), id];
    await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: null,
      msg: '编辑成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
