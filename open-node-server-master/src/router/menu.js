/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-04-25 14:34:48
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-18 14:27:53
 * @FilePath: \Backstage\Server\src\router\menu.js
 */
const express = require('express');
const db = require('../utils/connDB');
const { handleError } = require('../utils/common.js');
const { verifyToken } = require('../utils/handleToken');

const router = express.Router();

// 菜单查询
router.get('/list', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    const { menu_name, status } = req.query;

    const conditions = [];
    const params = [];

    if (menu_name) {
      conditions.push('menu_name LIKE ?');
      params.push(`%${menu_name}%`);
    }
    if (status !== undefined && status !== '') {
      conditions.push('status = ?');
      params.push(Number(status));
    }

    // 如果没有筛选条件，默认只查 status=1 的
    let whereClause;
    let allParams;
    if (conditions.length > 0) {
      whereClause = ' WHERE ' + conditions.join(' AND ');
      allParams = params;
    } else {
      whereClause = ' WHERE status = 1';
      allParams = [];
    }

    const sql = `SELECT * FROM sys_menu${whereClause} ORDER BY menu_sort ASC`;
    const result = await db.queryAsync(sql, allParams);
    res.send({
      code: 200,
      data: result.results,
      msg: '查询成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 菜单新增
router.post('/add', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { menu_name, parent_id, menu_type, icon, status, menu_sort, path, component, query, visible } = req.body;

    const sql = `INSERT INTO sys_menu (menu_name, parent_id, menu_type, icon, status, menu_sort, path, component, query, visible, create_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const params = [menu_name, parent_id, menu_type, icon, status, menu_sort, path, component, query, visible, new Date()];
    const result = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: result.insertId,
      msg: '新增成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 菜单修改
router.put('/edit', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { menu_id, menu_name, parent_id, menu_type, icon, status, menu_sort, path, component, query, visible } = req.body;

    const sql = `UPDATE sys_menu SET menu_name=?, parent_id=?, menu_type=?, icon=?, status=?, menu_sort=?, path=?, component=?, query=?, visible=?, create_time=? WHERE menu_id=?`;
    const params = [menu_name, parent_id, menu_type, icon, status, menu_sort, path, component, query, visible, new Date(), menu_id];
    const result = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: result.affectedRows,
      msg: '修改成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 菜单删除
router.delete('/delete/:menu_id', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { menu_id } = req.params;

    const sql = `DELETE FROM sys_menu WHERE menu_id = ?`;
    const result = await db.queryAsync(sql, [menu_id]);
    res.send({
      code: 200,
      data: result.affectedRows,
      msg: '删除成功'
    });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
