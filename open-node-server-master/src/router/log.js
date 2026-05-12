/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-07-05 15:45:41
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-26 11:20:47
 * @FilePath: \Backstage\Server\src\router\log.js
 */
const { getOS, getBrowserName, getCityByIp, handleError } = require('../utils/common');
const express = require('express');
const { verifyToken } = require('../utils/handleToken');
const db = require('../utils/connDB');
const Excel = require('exceljs');
const moment = require('moment');

const router = express.Router();

// 新增登录日志 / 访问日志在/router\blog\index
router.post('/add', async (req, res) => {
  try {
    let token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    let ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'Unknown';
    if (ip.includes(':')) {
      ip = ip.includes(':') ? ip.split(':').slice(-1)[0] : ip;
    }
    let { address, isp, sheng, shi, xian } = await getCityByIp(ip);
    const os = getOS(req.headers['user-agent']);
    const browser = getBrowserName(req.headers['user-agent']);
    const sql = `INSERT INTO logs (username, ip, city, sheng, shi, xian, isp, browser, os, create_time, type) VALUES (?,?,?,?,?,?,?,?,?,?,?)`;
    const params = [user.username, ip, address, sheng, shi, xian, isp, browser, os, moment().format('YYYY-MM-DD HH:mm:ss'), 0];
    await db.queryAsync(sql, params);
    res.send({ code: 200, msg: 'success', token });
  } catch (error) {
    handleError(res, error);
  }
});

// 编辑日志
router.post('/edit', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { id, username, ip, city, browser, os } = req.body;

    // 使用参数化查询构建动态 UPDATE
    const setClauses = [];
    const params = [];

    if (username) { setClauses.push('username = ?'); params.push(username); }
    if (ip) { setClauses.push('ip = ?'); params.push(ip); }
    if (city) { setClauses.push('city = ?'); params.push(city); }
    if (browser) { setClauses.push('browser = ?'); params.push(browser); }
    if (os) { setClauses.push('os = ?'); params.push(os); }

    if (setClauses.length === 0) {
      return res.send({ code: 200, msg: 'success', token });
    }

    params.push(id);
    const sql = `UPDATE logs SET ${setClauses.join(', ')} WHERE id = ?`;
    await db.queryAsync(sql, params);
    res.send({ code: 200, msg: 'success', token });
  } catch (error) {
    handleError(res, error);
  }
});

// 日志列表
router.get('/list', async (req, res) => {
  try {
    let { page = 1, size = 10, city, username, type } = req.query;
    page = Number(page) || 1;
    size = Number(size) || 10;
    const offset = (page - 1) * size;

    const conditions = [];
    const params = [];
    const lenParams = [];

    if (type) {
      conditions.push('type = ?');
      params.push(type);
      lenParams.push(type);
    }
    if (city) {
      conditions.push('city LIKE ?');
      params.push(`%${city}%`);
      lenParams.push(`%${city}%`);
    }
    if (username) {
      conditions.push('username LIKE ?');
      params.push(`%${username}%`);
      lenParams.push(`%${username}%`);
    }

    const whereClause = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';
    const sql = `SELECT * FROM logs${whereClause} ORDER BY id DESC LIMIT ? OFFSET ?`;
    params.push(Number(size), Number(offset));
    const totalSql = `SELECT COUNT(*) as total FROM logs${whereClause}`;

    const logRes = await db.queryAsync(sql, params);
    const totalRes = await db.queryAsync(totalSql, lenParams);
    res.send({
      code: 200,
      msg: 'success',
      data: logRes.results,
      total: totalRes.results[0].total
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 统计34个省份的访问统计以及其他统计
router.get('/province', async (req, res) => {
  try {
    const citys = [
      '北京','天津','河北','山西','内蒙古','辽宁','吉林','黑龙江',
      '上海','江苏','浙江','安徽','福建','江西','山东','河南',
      '湖北','湖南','广东','广西','海南','重庆','四川','贵州',
      '云南','西藏','陕西','甘肃','青海','宁夏','新疆','台湾','香港','澳门'
    ];

    // 使用参数化查询构建省份统计
    const selectParts = [];
    const notLikeConditions = [];
    const params = [];

    citys.forEach(city => {
      selectParts.push(`SELECT ? as city, COUNT(*) as total FROM logs WHERE type = 1 AND city LIKE ?`);
      params.push(city, `%${city}%`);
      notLikeConditions.push('city NOT LIKE ?');
      params.push(`%${city}%`);
    });

    // "其他" 统计
    const notLikePlaceholders = citys.map(() => '?').join(' AND ');
    const otherPart = `SELECT '其他' as city, COUNT(*) as total FROM logs WHERE type = 1 AND ${notLikePlaceholders}`;
    // 复用前面的 NOT LIKE 参数
    const otherParams = citys.map(city => `%${city}%`);

    const sql = selectParts.join(' UNION ') + ' UNION ' + otherPart;
    const allParams = [...params, ...otherParams];

    const ress = await db.queryAsync(sql, allParams);
    res.send({
      code: 200,
      msg: 'success',
      data: ress.results
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除日志
router.post('/del/:id', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { id } = req.params;
    await db.queryAsync('DELETE FROM logs WHERE id = ?', [id]);
    res.send({ code: 200, msg: 'success' });
  } catch (error) {
    handleError(res, error);
  }
});

// 日志导出
router.get('/export', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { city, username, type = '0' } = req.query;

    const conditions = [];
    const params = [];

    if (type) {
      conditions.push('type = ?');
      params.push(type);
    }
    if (city) {
      conditions.push('city LIKE ?');
      params.push(`%${city}%`);
    }
    if (username) {
      conditions.push('username LIKE ?');
      params.push(`%${username}%`);
    }

    const whereClause = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';
    const sql = `SELECT * FROM logs${whereClause} ORDER BY id DESC`;
    const logRes = await db.queryAsync(sql, params);
    let data = logRes.results;

    const workbook = new Excel.Workbook();
    const worksheet = workbook.addWorksheet(type == '1' ? 'Blog访问' : '登录日志');
    let blogTableTitle = [
      { header: 'IP', key: 'ip', width: 20 },
      { header: '登录城市', key: 'city', width: 18 },
      { header: '登录浏览器', key: 'browser', width: 24 },
      { header: 'os', key: 'os', width: 18 },
      { header: '初次访问时间', key: 'create_time', width: 20 },
      { header: '最后访问时间', key: 'update_time', width: 20 }
    ];
    let loginTableTitle = [
      { header: '登录账号', key: 'username', width: 20 },
      { header: 'IP', key: 'ip', width: 20 },
      { header: '登录城市', key: 'city', width: 18 },
      { header: '登录浏览器', key: 'browser', width: 24 },
      { header: 'os', key: 'os', width: 18 },
      { header: '登录时间', key: 'create_time', width: 20 }
    ];

    if (type === '1') {
      worksheet.columns = blogTableTitle;
      worksheet.columns.forEach(column => {
        column.font = { bold: true };
        column.alignment = { horizontal: 'center', vertical: 'middle' };
        column.height = 40;
      });
      data.forEach((item) => {
        const rowData = worksheet.addRow([item.ip, item.city, item.browser, item.os, item.create_time, item.last_visit_time]);
        rowData.height = 30;
        rowData.alignment = { horizontal: 'center', vertical: 'middle' };
      });
    } else {
      worksheet.columns = loginTableTitle;
      worksheet.columns.forEach(column => {
        column.font = { bold: true };
        column.alignment = { horizontal: 'center', vertical: 'middle' };
        column.height = 40;
      });
      data.forEach((item) => {
        const rowData = worksheet.addRow([item.username, item.ip, item.city, item.browser, item.os, item.create_time]);
        rowData.height = 30;
        rowData.alignment = { horizontal: 'center', vertical: 'middle' };
      });
    }

    const buffer = await workbook.xlsx.writeBuffer();
    const realName = encodeURI(type == '1' ? 'Blog访问.xlsx' : '登录日志.xlsx', 'GBK').toString('iso8859-1');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + realName);
    res.send(buffer);
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
