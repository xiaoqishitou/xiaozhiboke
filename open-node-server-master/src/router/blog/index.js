/*
 * @Description: 博客访问日志和统计路由
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-30 17:03:07
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-04-07
 * @FilePath: \Backstage\Server\src\router\blog\index.js
 */
const { getOS, getBrowserName, getCityByIp } = require('../../utils/common');
const express = require('express');
const db = require('../../utils/connDB');
const router = express.Router();
const moment = require('moment');

// 新增 blog 访问日志
router.get('/visit/add', async (req, res) => {
  let ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'Unknown';
  if (ip.includes(':')) {
    ip = ip.includes(':') ? ip.split(':').slice(-1)[0] : ip;
  }
  let { address, sheng, shi, xian, isp } = await getCityByIp(ip);
  const os = getOS(req.headers['user-agent']);
  const browser = getBrowserName(req.headers['user-agent']);
  const todayStart = moment().format('YYYY-MM-DD') + ' 00:00:00';
  const todayEnd = moment().format('YYYY-MM-DD') + ' 23:59:59';
  const now = moment().format('YYYY-MM-DD HH:mm:ss');

  try {
    const result = await db.queryAsync(
      'SELECT * FROM logs WHERE type = ? AND ip = ? AND create_time >= ? AND create_time <= ?',
      [1, ip, todayStart, todayEnd]
    );
    if (result.results.length === 0) {
      await db.queryAsync(
        'INSERT INTO logs (username, ip, city, sheng, shi, xian, isp, os, browser, create_time, last_visit_time, type) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        ['visitor', ip, address, sheng, shi, xian, isp, os, browser, now, now, 1]
      );
      res.send({
        code: 200,
        msg: 'add visit success',
        data: { ip, city: address, os, browser, isp }
      });
    } else {
      await db.queryAsync(
        'UPDATE logs SET last_visit_time = ? WHERE ip = ? AND create_time >= ? AND create_time <= ?',
        [now, ip, todayStart, todayEnd]
      );
      res.send({
        code: 200,
        msg: 'ip has been visited today',
        data: { ip, city: address, os, browser, isp }
      });
    }
  } catch (error) {
    console.error('failed to add visit', error);
    res.send({
      code: 500,
      msg: 'failed to add visit',
      data: { ip }
    });
  }
});

// blog 访问统计
router.get('/visit/total', async (req, res) => {
  let today = 0;
  let yesterday = 0;
  let currentMonth = 0;
  let sum = 0;
  try {
    const todayStart = moment().format('YYYY-MM-DD') + ' 00:00:00';
    const todayEnd = moment().format('YYYY-MM-DD') + ' 23:59:59';

    const result = await db.queryAsync(
      'SELECT count(*) as total FROM logs WHERE type = ? AND create_time >= ? AND create_time <= ?',
      [1, todayStart, todayEnd]
    );
    today = result.results[0].total;

    const yesterdayStart = moment().subtract(1, 'days').format('YYYY-MM-DD') + ' 00:00:00';
    const yesterdayEnd = moment().subtract(1, 'days').format('YYYY-MM-DD') + ' 23:59:59';
    const yesterdayResult = await db.queryAsync(
      'SELECT count(*) as total FROM logs WHERE type = ? AND create_time >= ? AND create_time <= ?',
      [1, yesterdayStart, yesterdayEnd]
    );
    yesterday = yesterdayResult.results[0].total;

    const monthStart = moment().startOf('month').format('YYYY-MM-DD') + ' 00:00:00';
    const monthEnd = moment().endOf('month').format('YYYY-MM-DD') + ' 23:59:59';
    const currentMonthResult = await db.queryAsync(
      'SELECT count(*) as total FROM logs WHERE type = ? AND create_time >= ? AND create_time <= ?',
      [1, monthStart, monthEnd]
    );
    currentMonth = currentMonthResult.results[0].total;

    const sumResult = await db.queryAsync(
      'SELECT count(*) as total FROM logs WHERE type = ?',
      [1]
    );
    sum = sumResult.results[0].total;

    res.send({
      code: 200,
      msg: 'get visit total success',
      data: {
        today,
        yesterday,
        currentMonth,
        sum
      }
    });
  } catch (error) {
    console.error('get visit total failed', error);
    res.send({
      code: 500,
      msg: 'get visit total failed',
      data: {}
    });
  }
});

module.exports = router;
