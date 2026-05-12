/*
 * @Description: 收入管理路由（参数化查询版本）
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-04-15 14:29:31
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-04-07
 * @FilePath: \Backstage\Server\src\router\wages.js
 */
const express = require('express');
const db = require('../utils/connDB');
const router = express.Router();
const { verifyToken } = require('../utils/handleToken');
const Excel = require('exceljs');
const fs = require('fs');
const axios = require('axios');
const moment = require('moment');
const { handleError } = require('../utils/common.js');

// 获取收入列表
router.get('/list', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  let { page = 1, size = 10, source, eDate, sDate } = req.query;
  page = Number(page) || 1;
  size = Number(size) || 10;
  let offset = (page - 1) * size;

  const conditions = [];
  const params = [];
  const countParams = [];

  if (eDate && sDate) {
    conditions.push('(date >= ? AND date <= ?)');
    const startDate = sDate + '-01 00:00:00';
    const endDate = eDate + '-28 23:59:59';
    params.push(startDate, endDate);
    countParams.push(startDate, endDate);
  }
  if (source) {
    conditions.push('source = ?');
    params.push(source);
    countParams.push(source);
  }
  conditions.push('del_flag = ?');
  params.push(0);
  countParams.push(0);

  const whereClause = conditions.join(' AND ');

  try {
    const countRes = await db.queryAsync(
      `SELECT count('id') as total FROM wages WHERE ${whereClause}`,
      countParams
    );
    const total = countRes.results[0]["count('id')"];

    const wagesRes = await db.queryAsync(
      `SELECT * FROM wages WHERE ${whereClause} ORDER BY date DESC, create_time DESC LIMIT ? OFFSET ?`,
      [...params, size, offset]
    );
    const sumRes = await db.queryAsync(
      `SELECT SUM(money) as sum FROM wages WHERE ${whereClause}`,
      countParams
    );

    let data = wagesRes.results;
    let sum = sumRes.results[0]['sum'];

    if (!token) {
      res.send({ code: 200, data, msg: '获取成功', total, sum });
    } else {
      const user = verifyToken(token);
      if (user && user.role_key !== 'admin') {
        data.forEach(item => {
          item.title = '不准偷看金额';
          item.date = moment().format('YYYY-MM-DD HH:mm:ss');
          item.money = '******';
          item.pic = '/imgs/wages/oneyi.png';
          item.remark = '隐私信息不能偷看哟';
        });
        sum = 100000000;
      }
      res.send({ code: 200, data, msg: '获取成功', total, sum });
    }
  } catch (error) {
    res.send({ code: 500, data: null, msg: '获取失败' });
  }
});

// 新增收入
router.post('/add', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    let { title, money, date, pic, source, remark } = req.body;
    date = moment(date).format('YYYY-MM') + '-15';
    await db.queryAsync(
      'INSERT INTO wages (title, money, date, pic, source, remark, del_flag, create_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, money, date, pic, source, remark, 0, new Date()]
    );
    res.send({ code: 200, data: null, msg: '新增成功' });
  } catch (error) {
    handleError(res, error);
  }
});

// 修改收入
router.put('/edit', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    let currentDate = moment().format('YYYY-MM-DD HH:mm:ss');
    let { id, title, money, date, pic, source, remark } = req.body;
    date = moment(date).format('YYYY-MM') + '-15';
    await db.queryAsync(
      'UPDATE wages SET title = ?, money = ?, date = ?, pic = ?, source = ?, remark = ?, create_time = ? WHERE id = ?',
      [title, money, date, pic, source, remark, currentDate, parseInt(id)]
    );
    res.send({ code: 200, data: null, msg: '修改成功' });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除收入
router.delete('/del/:id', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { id } = req.params;
    await db.queryAsync('UPDATE wages SET del_flag = 1 WHERE id = ?', [parseInt(id)]);
    res.send({ code: 200, data: null, msg: '删除成功' });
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

    const conditions = [];
    const params = [];
    if (eDate && sDate) {
      conditions.push('(date >= ? AND date <= ?)');
      params.push(sDate + '-01', eDate + '-28');
    }
    if (source) {
      conditions.push('source = ?');
      params.push(source);
    }
    conditions.push('del_flag = ?');
    params.push(0);

    const whereClause = conditions.join(' AND ');
    const ress = await db.queryAsync(`SELECT * FROM wages WHERE ${whereClause} ORDER BY date DESC`, params);
    const data = ress.results;

    const dictRes = await db.queryAsync("SELECT * FROM sys_dict WHERE dictType = 'wages_source' AND pid <> 0 ORDER BY sort ASC");
    const dictData = dictRes.results;
    data.forEach(item => {
      const dict = dictData.find(d => d.value === item.source);
      item.sourceStr = dict ? dict.label : item.source;
    });

    const workbook = new Excel.Workbook();
    const worksheet = workbook.addWorksheet('收入明细');
    let baseTableTitle = [
      { header: '标题', key: 'title', width: 20 },
      { header: '月份', key: 'date', width: 12 },
      { header: '收入金额（元）', key: 'money', width: 16 },
      { header: '就职于', key: 'source', width: 12 },
      { header: '备注', key: 'remark', width: 24 }
    ];
    if (includePic == 'true') {
      baseTableTitle.push({ header: '收入截图', key: 'pic', width: 16 });
    }
    worksheet.columns = baseTableTitle;

    data.forEach(async (item, index) => {
      const rowData = worksheet.addRow([item.title, item.date, item.money, item.sourceStr, item.remark]);
      rowData.height = 50;
    });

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
    const realName = encodeURI('收入报表.xlsx', 'GBK').toString('iso8859-1');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + realName);
    res.send(buffer);
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
