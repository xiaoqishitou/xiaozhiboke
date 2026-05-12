/*
 * @Description: 友情链接路由（参数化查询版本）
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-18 16:49:23
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-04-07
 * @FilePath: \Backstage\Server\src\router\blog\friendLink.js
 */
const express = require('express');
const db = require('../../utils/connDB');
const router = express.Router();
const moment = require('moment');
const { handleError } = require('../../utils/common.js');
const { verifyToken } = require('../../utils/handleToken');

// 获取友情链接列表
router.get('/list', async (req, res) => {
  let { name, startTime, endTime, isAll } = req.query;
  const conditions = [];
  const params = [];

  if (!isAll) {
    conditions.push('status = 1');
  }
  if (name) {
    conditions.push('name LIKE ?');
    params.push(`%${name}%`);
  }
  if (startTime && endTime) {
    conditions.push('createTime BETWEEN ? AND ?');
    params.push(startTime, endTime);
  }

  const whereClause = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';
  try {
    const countRes = await db.queryAsync(`SELECT count(*) as total FROM friend_link${whereClause}`, params);
    const total = countRes.results[0].total;
    const result = await db.queryAsync(`SELECT * FROM friend_link${whereClause} ORDER BY createTime ASC`, params);
    res.send({ code: 200, data: result.results, total });
  } catch (err) {
    res.send({ code: 200, data: [], total: 0, msg: '500 服务器错误' });
  }
});

// 新增友情链接
router.post('/add', (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    let { name, url, profile, isQQ, logo, status } = req.body;
    let sql = 'INSERT INTO friend_link (name, url, profile, isQQ, logo, createTime, status) VALUES (?, ?, ?, ?, ?, ?, ?)';
    let params = [name, url, profile, isQQ, logo, moment().format('YYYY-MM-DD HH:mm:ss'), status];
    db.queryAsync(sql, params)
      .then(() => { res.send({ code: 200, data: null, msg: '新增成功' }); })
      .catch(err => { handleError(res, err); });
  } catch (err) {
    handleError(res, err);
  }
});

// 编辑友情链接
router.put('/edit', (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    let { id, name, url, profile, isQQ, logo, status } = req.body;
    let sql = 'UPDATE friend_link SET name = ?, url = ?, profile = ?, isQQ = ?, logo = ?, status = ? WHERE id = ?';
    let params = [name, url, profile, isQQ, logo, status, id];
    db.queryAsync(sql, params)
      .then(() => { res.send({ code: 200, data: null, msg: '编辑成功' }); })
      .catch(err => { handleError(res, err); });
  } catch (err) {
    handleError(res, err);
  }
});

// 删除友情链接
router.delete('/del/:id', (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    let { id } = req.params;
    db.queryAsync('DELETE FROM friend_link WHERE id = ?', [id])
      .then(() => { res.send({ code: 200, data: null, msg: '删除成功' }); })
      .catch(err => { handleError(res, err); });
  } catch (err) {
    handleError(res, err);
  }
});

module.exports = router;
