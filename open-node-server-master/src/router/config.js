/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-12-22 15:53:03
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-24 09:30:19
 * @FilePath: \Backstage\Server\src\router\config.js
 */
const express = require('express');
const db = require('../utils/connDB');
const { verifyToken } = require('../utils/handleToken');
const { handleError } = require('../utils/common.js');

const router = express.Router();

// 允许更新的列名白名单（防止 SQL 注入）
const ALLOWED_BLOG_COLUMNS = [
  'webName', 'webDesc', 'webAvatar', 'icp', 'hitokoto',
  'musicId', 'showMusic', 'showHitokoto', 'showSkeleton',
  'showCat', 'webBg', 'webTheme', 'defaultArticleCover'
];
const ALLOWED_BS_COLUMNS = [
  'webName', 'webDesc', 'webAvatar', 'icp',
  'showLive2d', 'showFooter'
];

// 获取blog配置信息
router.get('/blog/info', async (req, res) => {
  try {
    const sql = `SELECT * FROM project_config WHERE id = ?`;
    const result = await db.queryAsync(sql, ['blog']);
    res.send({
      code: 200,
      data: result.results[0],
      msg: 'success'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 更新blog配置信息
router.post('/blog/update', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');

    const paramKeys = Object.keys(req.body);
    const paramValues = Object.values(req.body);

    // 白名单校验：只允许更新预定义的列
    const validKeys = paramKeys.filter(key => ALLOWED_BLOG_COLUMNS.includes(key));
    if (validKeys.length === 0) {
      return res.send({ code: 400, msg: '没有可更新的字段' });
    }

    const setClauses = validKeys.map(key => `${key} = ?`).join(', ');
    const sql = `UPDATE project_config SET ${setClauses} WHERE id = ?`;
    const params = validKeys.map(key => req.body[key]);
    params.push('blog');

    const result = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: result,
      msg: 'success'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 获取bs配置信息
router.get('/bs/info', async (req, res) => {
  try {
    const sql = `SELECT * FROM project_config WHERE id = ?`;
    const result = await db.queryAsync(sql, ['bs']);
    res.send({
      code: 200,
      data: result.results[0],
      msg: 'success'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 更新bs配置信息
router.post('/bs/update', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');

    const paramKeys = Object.keys(req.body);
    const paramValues = Object.values(req.body);

    // 白名单校验：只允许更新预定义的列
    const validKeys = paramKeys.filter(key => ALLOWED_BS_COLUMNS.includes(key));
    if (validKeys.length === 0) {
      return res.send({ code: 400, msg: '没有可更新的字段' });
    }

    const setClauses = validKeys.map(key => `${key} = ?`).join(', ');
    const sql = `UPDATE project_config SET ${setClauses} WHERE id = ?`;
    const params = validKeys.map(key => req.body[key]);
    params.push('bs');

    const result = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: result,
      msg: 'success'
    });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
