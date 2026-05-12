/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-01-13 10:39:55
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-01-13 12:08:49
 * @FilePath: \Backstage\Server\src\router\donate.js
 */
const express = require('express');
const { verifyToken } = require('../utils/handleToken');
const { handleError } = require('../utils/common.js');
const db = require('../utils/connDB');
const moment = require('moment');

const router = express.Router();

// 捐赠列表
router.get('/list', async (req, res) => {
  let { page = 1, size = 10, name, startTime, endTime } = req.query;
  page = Number(page) || 1;
  size = Number(size) || 10;
  const offset = (page - 1) * size;

  const conditions = [];
  const params = [];
  const lenParams = [];

  if (name) {
    conditions.push('name LIKE ?');
    params.push(`%${name}%`);
    lenParams.push(`%${name}%`);
  }
  if (startTime && endTime) {
    conditions.push('createTime between ? and ?');
    params.push(startTime, endTime);
    lenParams.push(startTime, endTime);
  }

  const whereClause = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';
  const sql = `SELECT * FROM donate${whereClause} ORDER BY createTime DESC LIMIT ? OFFSET ?`;
  params.push(Number(size), Number(offset));
  const lenSql = `SELECT COUNT(*) as total FROM donate${whereClause}`;

  try {
    const lenRes = await db.queryAsync(lenSql, lenParams);
    const total = lenRes.results[0].total;
    const resData = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: resData.results,
      total,
      page,
      size
    });
  } catch (err) {
    handleError(res, err);
  }
});

// 新增捐赠
router.post('/add', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { name, url, profile, avatar, money } = req.body;

    const sql = `INSERT INTO donate (name, url, profile, avatar, money, createTime) VALUES (?,?,?,?,?,?)`;
    const params = [name, url, profile, avatar, money, moment().format('YYYY-MM-DD HH:mm:ss')];
    await db.queryAsync(sql, params);
    res.send({
      code: 200,
      message: '新增成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 修改捐赠
router.put('/update', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { id, name, url, profile, avatar, money } = req.body;

    const sql = `UPDATE donate SET name =?, url =?, profile =?, avatar =?, money = ?, updateTime = ? WHERE id = ?`;
    const params = [name, url, profile, avatar, money, moment().format('YYYY-MM-DD HH:mm:ss'), id];
    await db.queryAsync(sql, params);
    res.send({
      code: 200,
      message: '修改成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除捐赠
router.delete('/delete/:id', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { id } = req.params;

    const sql = `DELETE FROM donate WHERE id = ?`;
    await db.queryAsync(sql, [id]);
    res.send({
      code: 200,
      message: '删除成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
