/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-04-01 09:35:52
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-19 09:50:46
 * @FilePath: \Backstage\Server\src\router\favors.js
 */
const express = require('express');
const db = require('../utils/connDB');
const Excel = require('exceljs');
const { verifyToken } = require('../utils/handleToken');
const multer = require('multer');
const { handleError } = require('../utils/common.js');
const moment = require('moment');
const fs = require('fs');

const router = express.Router();

// 分页查询人情来往列表
router.get('/list', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  let { dictType, name, page = 1, size = 10 } = req.query;
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    page = Number(page) || 1;
    size = Number(size) || 10;
    let offset = (page - 1) * size;

    const conditions = [];
    const params = [];
    const lenParams = [];

    if (user.role_key == 'admin') {
      if (dictType) {
        conditions.push('favors_timer = ?');
        params.push(dictType);
        lenParams.push(dictType);
        if (name) {
          conditions.push('favors_name LIKE ?');
          params.push(`%${name}%`);
          lenParams.push(`%${name}%`);
        }
      } else {
        if (name) {
          conditions.push('favors_name LIKE ?');
          params.push(`%${name}%`);
          lenParams.push(`%${name}%`);
        }
      }
    } else {
      conditions.push('role_key = ?');
      params.push(user.role_key);
      lenParams.push(user.role_key);
      if (dictType) {
        conditions.push('favors_timer = ?');
        params.push(dictType);
        lenParams.push(dictType);
        if (name) {
          conditions.push('favors_name LIKE ?');
          params.push(`%${name}%`);
          lenParams.push(`%${name}%`);
        }
      } else {
        if (name) {
          conditions.push('favors_name LIKE ?');
          params.push(`%${name}%`);
          lenParams.push(`%${name}%`);
        }
      }
    }

    const whereClause = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';
    let sql = `SELECT * FROM favors${whereClause} ORDER BY favors_id ASC LIMIT ? OFFSET ?`;
    params.push(Number(size), Number(offset));
    let lenSql = `SELECT count(favors_id) FROM favors${whereClause}`;

    const count = await db.queryAsync(lenSql, lenParams);
    const res1 = await db.queryAsync(sql, params);
    let data = res1.results;
    let total = count.results[0]["count('favors_id')"];
    res.send({
      code: 200,
      data: data,
      msg: 'success',
      total: total
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 编辑人情来往
router.post('/edit', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    let { favors_id, favors_name, favors_timer, favors_money, favors_backMoney, remark, role_key, role_str } = req.body;

    if (favors_name) {
      let sql = `UPDATE favors SET favors_name = ?, favors_timer = ?, favors_money = ?, favors_backMoney = ?, remark = ?, role_key = ?, role_str = ?, update_time = ? WHERE favors_id = ?`;
      const params = [favors_name, favors_timer, favors_money, favors_backMoney, remark,
        role_key ? role_key : user.role_key,
        role_str ? role_str : user.role_str,
        new Date(), favors_id];
      await db.queryAsync(sql, params);
    } else {
      let sql = `UPDATE favors SET favors_backMoney = ?, update_time = ? WHERE favors_id = ?`;
      const params = [favors_backMoney, new Date(), favors_id];
      await db.queryAsync(sql, params);
    }

    res.send({
      code: 200,
      data: null,
      msg: 'success'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 新增人情来往
router.post('/add', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    let { favors_name, favors_timer, favors_money, favors_backMoney, remark, role_key, role_str } = req.body;
    let sql = `INSERT INTO favors (favors_name, role_key, role_str, favors_timer, favors_money, favors_backMoney, remark, create_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    const params = [favors_name,
      role_key ? role_key : user.role_key,
      role_str ? role_str : user.role_str,
      favors_timer, favors_money, favors_backMoney, remark, new Date()];
    await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: null,
      msg: 'success'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除
router.delete('/del', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    let { id } = req.query;
    let sql = `DELETE FROM favors WHERE favors_id = ?`;
    await db.queryAsync(sql, [id]);
    res.send({
      code: 200,
      data: null,
      msg: 'success'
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

    let { dictType, name } = req.query;

    const conditions = [];
    const params = [];

    if (user.role_key == 'admin') {
      if (dictType) {
        conditions.push('favors_timer = ?');
        params.push(dictType);
        if (name) {
          conditions.push('favors_name LIKE ?');
          params.push(`%${name}%`);
        }
      } else {
        if (name) {
          conditions.push('favors_name LIKE ?');
          params.push(`%${name}%`);
        }
      }
    } else {
      conditions.push('role_key = ?');
      params.push(user.role_key);
      if (dictType) {
        conditions.push('favors_timer = ?');
        params.push(dictType);
        if (name) {
          conditions.push('favors_name LIKE ?');
          params.push(`%${name}%`);
        }
      } else {
        if (name) {
          conditions.push('favors_name LIKE ?');
          params.push(`%${name}%`);
        }
      }
    }

    const whereClause = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';
    let sql = `SELECT * FROM favors${whereClause}`;
    const favorsRes = await db.queryAsync(sql, params);
    let data = favorsRes.results;

    const dictSql = `SELECT * FROM sys_dict WHERE dictType = 'favors_time' AND pid <> 0 ORDER BY sort ASC`;
    const favorsTimerRes = await db.queryAsync(dictSql);
    let dictData = favorsTimerRes.results;

    // 处理来往时间点字典
    data.forEach(item => {
      item.favorsTimerStr = dictData.find(dict => dict.value == item.favors_timer)?.label || '';
      item.create_time = item.create_time ? moment(item.create_time).format('YYYY-MM-DD HH:mm:ss') : '';
      item.update_time = item.update_time ? moment(item.update_time).format('YYYY-MM-DD HH:mm:ss') : '';
    });

    const workbook = new Excel.Workbook();
    const worksheet = workbook.addWorksheet(user.role_key == 'admin' ? '人情来往明细' : user.nickname ? user.nickname + '_人情来往明细' : '人情来往明细');
    let baseTableTitle = [
      { header: '姓名', key: 'favors_name', width: 20 },
      { header: '金额', key: 'favors_money', width: 12 },
      { header: '回礼', key: 'favors_backMoney', width: 16 },
      { header: '时间点', key: 'favors_timer', width: 12 },
      { header: '所属角色', key: 'role_key', width: 12 },
      { header: '所属角色名', key: 'role_str', width: 12 },
      { header: '创建时间', key: 'create_time', width: 12 },
      { header: '更新时间', key: 'update_time', width: 12 },
      { header: '备注', key: 'remark', width: 24 }
    ];
    worksheet.columns = baseTableTitle;

    data.forEach((item) => {
      const rowData = worksheet.addRow([item.favors_name, item.favors_money, item.favors_backMoney, item.favorsTimerStr, item.role_key, item.role_str, item.create_time, item.update_time, item.remark]);
      rowData.height = 22;
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const realName = encodeURI('人情来往明细.xlsx', 'GBK').toString('iso8859-1');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + realName);
    res.send(buffer);
  } catch (error) {
    handleError(res, error);
  }
});

// 配置 multer 存储
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const path = '../public/temp';
    if (!fs.existsSync(path)) {
      fs.mkdirSync(path, { recursive: true });
    }
    cb(null, path);
  },
  filename: function (req, file, cb) {
    cb(null, 'favors_' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// 导入
router.post('/import', upload.single('file'), async (req, res) => {
  let token = req.cookies['bs-cookie'];
  const { role_key, role_str } = req.body;
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');

    const workbook = new Excel.Workbook();
    const filePath = req.file.path;
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(1);
    const data = [];
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber === 1) return; // 跳过表头
      const rowData = row.values.slice(1);
      data.push(rowData);
    });

    let sql = 'INSERT INTO favors (favors_name, favors_money, favors_backMoney, favors_timer, remark, role_key, role_str, create_time) VALUES ?';
    const params = data.map(item => [
      item[0], item[1], item[2], item[3], item[4],
      user.role_key == 'admin' ? role_key : user.role_key,
      user.role_key == 'admin' ? role_str : user.role_str,
      new Date()
    ]);
    const result = await db.queryAsync(sql, [params]);
    res.send({
      code: 200,
      data: data,
      msg: '导入成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 导出模版
router.get('/template', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    const workbook = new Excel.Workbook();
    const worksheet = workbook.addWorksheet('人情来往模版');
    const baseTableTitle = [
      { header: '姓名', key: 'favors_name', width: 20 },
      { header: '金额', key: 'favors_money', width: 12 },
      { header: '回礼', key: 'favors_backMoney', width: 16 },
      { header: '时间点', key: 'favors_timer', width: 12 },
      { header: '备注', key: 'remark', width: 24 }
    ];
    worksheet.columns = baseTableTitle;
    const rowData = worksheet.addRow(['张三', '100', '50', '1', '新年快乐']);
    rowData.height = 22;
    const buffer = await workbook.xlsx.writeBuffer();
    const realName = encodeURI('人情来往模版.xlsx', 'GBK').toString('iso8859-1');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + realName);
    res.send(buffer);
  } catch (err) {
    handleError(res, err);
  }
});

module.exports = router;
