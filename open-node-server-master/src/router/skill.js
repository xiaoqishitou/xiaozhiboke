/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-06-26 10:20:25
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-11-20 15:49:39
 * @FilePath: /backstage/Server/src/router/skill.js
 */
const express = require('express');
const db = require('../utils/connDB');
const Excel = require('exceljs');
const multer = require('multer');
const { handleError } = require('../utils/common');

const router = express.Router();

// 获取技能列表
router.get('/list', async (req, res) => {
  let { page = 1, size = 20, name, level } = req.query;
  page = Number(page) || 1;
  size = Number(size) || 20;
  let offset = (page - 1) * size;

  const conditions = [];
  const params = [];
  const lenParams = [];

  if (name) {
    conditions.push('name LIKE ?');
    params.push(`%${name}%`);
    lenParams.push(`%${name}%`);
  }
  if (level) {
    conditions.push('level = ?');
    params.push(Number(level));
    lenParams.push(Number(level));
  }

  const whereClause = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';
  let sql = `SELECT * FROM skill${whereClause} ORDER BY id ASC LIMIT ? OFFSET ?`;
  params.push(Number(size), Number(offset));

  let lenSql = `SELECT count(id) FROM skill${whereClause}`;

  try {
    const lenRes = await db.queryAsync(lenSql, lenParams);
    const result = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: result.results,
      total: lenRes.results[0]["count('id')"],
      msg: 'success'
    });
  } catch (err) {
    console.error('获取技能列表失败:', err);
    handleError(res, err);
  }
});

// 导出技能
router.post('/export', async (req, res) => {
  const { template } = req.body;
  const sql = 'SELECT * FROM skill';
  try {
    const result = await db.queryAsync(sql);
    const data = result.results;
    const workbook = new Excel.Workbook();
    const worksheet = workbook.addWorksheet('收入明细');
    let baseTableTitle = [
      { header: '技能名称', key: 'name', width: 12 },
      { header: '技能等级', key: 'level', width: 10 },
      { header: '技能描述', key: 'description', width: 20 },
      { header: '技能类型', key: 'type', width: 12 },
      { header: '技能效果', key: 'effect', width: 18 },
      { header: '技能消耗', key: 'cost', width: 18 },
      { header: '技能持续时间', key: 'duration', width: 20 },
      { header: '技能范围', key: 'ranges', width: 20 },
      { header: '技能目标', key: 'target', width: 20 }
    ];
    worksheet.columns = baseTableTitle;
    if (!template) {
      data.forEach((item) => {
        const rowData = worksheet.addRow([item.name, item.level, item.description, item.type, item.effect, item.cost, item.duration, item.ranges, item.target]);
        rowData.height = 50;
      });
    } else {
      const rowData = worksheet.addRow(['大刀斩', '5', '技能描述', '大招', '亚瑟王那样的大招', '10000', '10', '500', '目标：亚瑟王']);
      rowData.height = 50;
    }
    const buffer = await workbook.xlsx.writeBuffer();
    const realName = encodeURI('技能报表.xlsx', 'GBK').toString('iso8859-1');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=' + realName);
    res.send(buffer);
  } catch (err) {
    console.error('导出技能失败:', err);
    res.send({
      code: 500,
      msg: 'failed'
    });
  }
});

// 配置 multer 存储
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '../public/common');
  },
  filename: function (req, file, cb) {
    cb(null, 'skill_' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// 导入技能
router.post('/import/:append', upload.single('file'), async (req, res) => {
  const { append } = req.params;

  try {
    // 判断是否是追加导入
    if (append == 2) {
      let cleanSql = 'TRUNCATE TABLE skill;';
      await db.queryAsync(cleanSql);
    }

    const workbook = new Excel.Workbook();
    const filePath = req.file.path;
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(1);
    const data = [];
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber === 1) return; // 跳过表头
      const rowData = row.values.slice(1); // 去掉第一列的索引
      data.push(rowData);
    });

    let sql = 'INSERT INTO skill (name, level, description, type, effect, cost, duration, ranges, target) VALUES ?';
    const params = data.map(item => [item[0], item[1], item[2], item[3], item[4], item[5], item[6], item[7], item[8]]);

    const result = await db.queryAsync(sql, [params]);
    res.send({
      code: 200,
      data: data,
      msg: '导入成功'
    });
  } catch (err) {
    console.error('导入技能失败:', err);
    res.send({
      code: 500,
      data: null,
      msg: '导入失败'
    });
  }
});

module.exports = router;
