/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-07-02 17:47:57
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-19 16:36:12
 * @FilePath: \Backstage\Server\src\router\home.js
 */
const express = require('express');
const db = require('../utils/connDB');
const router = express.Router();
const { verifyToken } = require('../utils/handleToken');
const moment = require('moment');
const { handleError } = require('../utils/common.js');

// 首页统计
router.get('/count', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    const resData = {
      wagesSum: 0,
      currentYearWagesSum: 0,
      favorsSum: 0,
      favarsBackSum: 0
    };

    // 总收入
    let sql = `SELECT SUM(money) as sum FROM wages WHERE del_flag = ?`;
    const params = [0];
    const { results } = await db.queryAsync(sql, params);
    resData.wagesSum = results[0].sum;

    // 近年收入
    const yearStart = moment().format('YYYY') + '-01-01';
    const yearEnd = moment().format('YYYY') + '-12-31';
    let currentYearWagesSumSql = `SELECT SUM(money) as sum FROM wages WHERE del_flag = ? AND date >= ? AND date <= ?`;
    const { results: currentYearWagesRes } = await db.queryAsync(currentYearWagesSumSql, [0, yearStart, yearEnd]);
    resData.currentYearWagesSum = currentYearWagesRes[0].sum;

    // 总人情 已还人情
    let favorSumSql, favorParams;
    if (user.role_key != 'admin') {
      favorSumSql = `SELECT SUM(favors_money) as sumM, SUM(favors_backMoney) as sumB FROM favors WHERE role_key = ?`;
      favorParams = [user.role_key];
    } else {
      favorSumSql = `SELECT SUM(favors_money) as sumM, SUM(favors_backMoney) as sumB FROM favors WHERE role_key = 'favor'`;
      favorParams = [];
    }

    const { results: favorRes } = await db.queryAsync(favorSumSql, favorParams);
    resData.favorsSum = favorRes[0].sumM;
    resData.favarsBackSum = favorRes[0].sumB;

    if (user.role_key == 'admin') {
      res.send({
        code: 200,
        data: resData,
        msg: '获取成功'
      });
    } else {
      res.send({
        code: 200,
        data: {
          wagesSum: 0, // 隐藏金额
          currentYearWagesSum: 0, // 隐藏金额
          favorsSum: resData.favorsSum,
          favarsBackSum: resData.favarsBackSum
        },
        msg: '获取成功'
      });
    }
  } catch (error) {
    handleError(res, error);
  }
});

// 近年收入统计
router.get('/yearIncome', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    let currentMonth = moment().format('YYYY-MM') + '-28';
    let preYearMonth = moment().subtract(1, 'year').format('YYYY-MM') + '-01';

    let sql = `SELECT date, money FROM wages WHERE del_flag = ? AND date >= ? AND date <= ? ORDER BY date ASC`;
    const params = [0, preYearMonth, currentMonth];
    const wagesRes = await db.queryAsync(sql, params);
    wagesRes.results.forEach(item => {
      item.date = moment(item.date).format('YYYY-MM');
    });
    if (!token) {
      res.send({
        code: 200,
        data: wagesRes.results,
        msg: '获取成功'
      });
    } else {
      const user = verifyToken(token);
      if (user.role_key == 'admin') {
        res.send({
          code: 200,
          data: wagesRes.results,
          msg: '获取成功'
        });
      } else {
        res.send({
          code: 200,
          data: wagesRes.results.map(item => {
            return { date: item.date, money: 0 }; // 隐藏金额
          }),
          msg: '获取成功'
        });
      }
    }
  } catch (error) {
    handleError(res, error);
  }
});

// 获取人情来往
router.get('/favors/list', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');

    let sql, sqlParams;
    if (user.role_key == 'admin' || user.role_key == 'visitor') {
      sql = `SELECT favors_name, favors_money, favors_backMoney, favors_timer FROM favors WHERE role_key = 'favor' ORDER BY favors_id ASC`;
      sqlParams = [];
    } else {
      sql = `SELECT favors_name, favors_money, favors_backMoney, favors_timer FROM favors WHERE role_key = ? ORDER BY favors_id ASC`;
      sqlParams = [user.role_key];
    }

    const favorsRes = await db.queryAsync(sql, sqlParams);
    if (user.role_key !== 'visitor') {
      res.send({
        code: 200,
        data: favorsRes.results,
        msg: '获取成功'
      });
    } else {
      res.send({
        code: 200,
        data: favorsRes.results.map(item => {
          return {
            favors_name: '隐私', // 隐藏姓名
            favors_money: item.favors_money,
            favors_backMoney: item.favors_backMoney
          };
        }),
        msg: '获取成功'
      });
    }
  } catch (error) {
    handleError(res, error);
  }
});

// 博客统计（用户数、文章数、评论数等）
router.get('/blogStats', async (req, res) => {
  try {
    const token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('token验证失败');

    const resData = {};

    // --- 博客相关 ---
    // 用户总数
    const userRes = await db.queryAsync(`SELECT COUNT(*) AS cnt FROM sys_user WHERE status = '0'`);
    resData.userCount = userRes.results[0].cnt;

    // 文章总数
    const articleRes = await db.queryAsync(`SELECT COUNT(*) AS cnt FROM article WHERE delFlag = 0`);
    resData.articleCount = articleRes.results[0].cnt;

    // 评论总数（含留言板+文章评论）
    const commentRes = await db.queryAsync(`SELECT COUNT(*) AS cnt FROM comment WHERE isCheck = 1`);
    resData.commentCount = commentRes.results[0].cnt;

    // 留言板评论数
    const msgBoardRes = await db.queryAsync(`SELECT COUNT(*) AS cnt FROM comment WHERE type = 0 AND isCheck = 1`);
    resData.msgBoardCount = msgBoardRes.results[0].cnt;

    // 文章评论数
    const articleCommentRes = await db.queryAsync(`SELECT COUNT(*) AS cnt FROM comment WHERE type = 1 AND isCheck = 1`);
    resData.articleCommentCount = articleCommentRes.results[0].cnt;

    // 文章总阅读量
    const readCountRes = await db.queryAsync(`SELECT COALESCE(SUM(readCount), 0) AS total FROM article WHERE delFlag = 0`);
    resData.totalReadCount = readCountRes.results[0].total;

    // 今日新增文章
    const todayArticleRes = await db.queryAsync(
      `SELECT COUNT(*) AS cnt FROM article WHERE delFlag = 0 AND DATE(createTime) = CURDATE()`
    );
    resData.todayArticleCount = todayArticleRes.results[0].cnt;

    // 本月新增文章
    const monthArticleRes = await db.queryAsync(
      `SELECT COUNT(*) AS cnt FROM article WHERE delFlag = 0 AND YEAR(createTime) = YEAR(CURDATE()) AND MONTH(createTime) = MONTH(CURDATE())`
    );
    resData.monthArticleCount = monthArticleRes.results[0].cnt;

    // --- 收入/人情相关 ---
    resData.wagesSum = 0;
    resData.currentYearWagesSum = 0;
    resData.favorsSum = 0;
    resData.favarsBackSum = 0;

    res.send({ code: 200, data: resData, msg: '获取成功' });
  } catch (error) {
    handleError(res, error);
  }
});

// 按月统计文章数量（近12个月，用于条形图）
router.get('/articleMonthlyStats', async (req, res) => {
  try {
    const token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('token验证失败');

    const sql = `
      SELECT DATE_FORMAT(createTime, '%Y-%m') AS month, COUNT(*) AS count
      FROM article
      WHERE delFlag = 0 AND createTime >= DATE_SUB(CURDATE(), INTERVAL 11 MONTH)
      GROUP BY DATE_FORMAT(createTime, '%Y-%m')
      ORDER BY month ASC
    `;
    const { results } = await db.queryAsync(sql);

    // 填充缺失的月份
    const monthMap = {};
    results.forEach(r => { monthMap[r.month] = r.count; });
    const months = [];
    const counts = [];
    for (let i = 11; i >= 0; i--) {
      const m = moment().subtract(i, 'months').format('YYYY-MM');
      months.push(m);
      counts.push(monthMap[m] || 0);
    }

    res.send({ code: 200, data: { months, counts }, msg: '获取成功' });
  } catch (error) {
    handleError(res, error);
  }
});

// 评论类型分布（用于饼图）
router.get('/commentTypeDist', async (req, res) => {
  try {
    const token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('token验证失败');

    const sql = `
      SELECT
        CASE WHEN type = 0 THEN '留言板' ELSE '文章评论' END AS name,
        COUNT(*) AS value
      FROM comment WHERE isCheck = 1 GROUP BY type
    `;
    const { results } = await db.queryAsync(sql);

    res.send({ code: 200, data: results, msg: '获取成功' });
  } catch (error) {
    handleError(res, error);
  }
});

// 用户角色分布（用于饼图）
router.get('/userRoleDist', async (req, res) => {
  try {
    const token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('token验证失败');

    const sql = `
      SELECT role_str AS name, COUNT(user_id) AS value
      FROM sys_user
      WHERE status = '0'
      GROUP BY role_str, role_key
    `;
    const { results } = await db.queryAsync(sql);

    res.send({ code: 200, data: results, msg: '获取成功' });
  } catch (error) {
    handleError(res, error);
  }
});

// 近7天每日评论数趋势（用于折线图/条形图）
router.get('/commentTrend', async (req, res) => {
  try {
    const token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('token验证失败');

    const sql = `
      SELECT DATE(\`time\`) AS date, COUNT(*) AS count
      FROM comment WHERE isCheck = 1 AND \`time\` >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
      GROUP BY DATE(\`time\`) ORDER BY date ASC
    `;
    const { results } = await db.queryAsync(sql);

    // 填充缺失日期
    const dateMap = {};
    results.forEach(r => { dateMap[r.date] = r.count; });
    const dates = [];
    const counts = [];
    for (let i = 6; i >= 0; i--) {
      const d = moment().subtract(i, 'days').format('YYYY-MM-DD');
      dates.push(d);
      counts.push(dateMap[d] || 0);
    }

    res.send({ code: 200, data: { dates, counts }, msg: '获取成功' });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
