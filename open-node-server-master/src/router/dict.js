/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-04-07 14:41:16
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-18 16:35:13
 * @FilePath: \Backstage\Server\src\router\dict.js
 */
const express = require('express');
const { verifyToken } = require('../utils/handleToken');
const { handleError } = require('../utils/common.js');
const db = require('../utils/connDB');
const { tranListToTree } = require('../utils/common');

const router = express.Router();

// 获取字典
router.get('/list', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    const reqParams = req.query;
    let params = {
      name: reqParams.name || '',
      dictType: reqParams.dictType || '',
      isAll: reqParams.isAll || false
    };

    // admin和visitor角色可以查看所有字典
    if (user.role_key === 'visitor' || user.role_key === 'admin') {
      let sql, sqlParams;
      if (params.name) {
        sql = `SELECT * FROM sys_dict WHERE label LIKE ? OR dictType LIKE ? ORDER BY sort ASC`;
        sqlParams = [`%${params.name}%`, `%${params.name}%`];
      } else {
        sql = 'SELECT * FROM sys_dict ORDER BY sort ASC';
        sqlParams = [];
      }
      const res1 = await db.queryAsync(sql, sqlParams);

      if (!res1.results.length) {
        return res.send({ code: 200, data: [], msg: 'success' });
      }

      // 提取所有 dictType，用参数化查询
      const dictTypes = [...new Set(res1.results.map(item => item.dictType))];
      const placeholders = dictTypes.map(() => '?').join(',');
      const resultSql = `SELECT * FROM sys_dict WHERE dictType IN (${placeholders}) ORDER BY sort ASC`;
      const res2 = await db.queryAsync(resultSql, dictTypes);
      let source = res2.results;

      if (user.role_key === 'visitor') {
        source.forEach((item) => {
          if (item.dictType == 'favors_time') {
            if (item.pid == 0) {
              item.label = '来往时间点';
            } else {
              item.label = `时间节点${item.value}`;
              item.remark = `小秘密${item.value}，不能偷看的`;
            }
          }
          if (item.dictType == 'wages_source') {
            if (item.pid != 0) {
              item.label = `企业${item.value}`;
              item.remark = `小秘密${item.value}，不能偷看的`;
            }
          }
        });
      }
      res.send({
        code: 200,
        data: tranListToTree(source, 'id', 'pid'),
        msg: 'success'
      });
    } else {
      const sql = `SELECT * FROM sys_dict WHERE dictType = ? AND role_key = ? ORDER BY sort ASC`;
      const params = ['favors_time', user.role_key];
      const res1 = await db.queryAsync(sql, params);
      res.send({
        code: 200,
        data: tranListToTree(res1.results, 'id', 'pid'),
        msg: 'success'
      });
    }
  } catch (error) {
    handleError(res, error);
  }
});

// 获取指定字典详情
router.get('/detail', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  const { dictType } = req.query;
  try {
    if (!dictType) throw new Error('dictType不能为空');
    let sql, params;

    if (dictType == 'favors_time') {
      const user = verifyToken(token);
      if (!user) throw new Error('JsonWebTokenError:token验证失败');
      if (user.role_key == 'admin') {
        sql = `SELECT * FROM sys_dict WHERE dictType = ? AND pid <> 0 ORDER BY sort ASC`;
        params = [dictType];
      } else {
        sql = `SELECT * FROM sys_dict WHERE dictType = ? AND role_key = ? AND pid <> 0 ORDER BY sort ASC`;
        params = [dictType, user.role_key];
      }
    } else {
      sql = `SELECT * FROM sys_dict WHERE dictType = ? AND pid <> 0 ORDER BY sort ASC`;
      params = [dictType];
    }

    const result = await db.queryAsync(sql, params);
    res.send({
      code: 200,
      data: result.results,
      msg: 'success'
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除字典
router.delete('/delete', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key === 'visitor') throw new Error('visitor权限不足');
    const { id } = req.body;

    // 查询字典
    const selectRes = await db.queryAsync('SELECT * FROM sys_dict WHERE id = ?', [id]);
    if (!selectRes.results.length) {
      return res.send({ code: 200, data: 0, msg: '字典不存在' });
    }

    // 如果删除顶级字典，则删除其下级字典
    if (selectRes.results[0].pid == 0) {
      let selectDictSql, selectDictParams;
      if (selectRes.results[0].dictType == 'favors_time') {
        selectDictSql = `SELECT * FROM sys_dict WHERE dictType = ? AND role_key = ?`;
        selectDictParams = [selectRes.results[0].dictType, selectRes.results[0].role_key];
      } else {
        selectDictSql = `SELECT * FROM sys_dict WHERE dictType = ?`;
        selectDictParams = [selectRes.results[0].dictType];
      }
      const dictRes = await db.queryAsync(selectDictSql, selectDictParams);
      const ids = dictRes.results.map(item => item.id);
      const placeholders = ids.map(() => '?').join(',');
      const deleteRes = await db.queryAsync(`DELETE FROM sys_dict WHERE id IN (${placeholders})`, ids);
      res.send({ code: 200, data: deleteRes.affectedRows, msg: '删除成功' });
    } else {
      const deleteRes = await db.queryAsync('DELETE FROM sys_dict WHERE id = ?', [id]);
      res.send({ code: 200, data: deleteRes.affectedRows, msg: '删除成功' });
    }
  } catch (error) {
    handleError(res, error);
  }
});

// 新增字典
router.post('/add', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key === 'visitor') throw new Error('visitor权限不足');
    const reqParams = req.body;
    let params = {
      label: reqParams.label,
      value: reqParams.value,
      dictType: reqParams.dictType,
      pid: reqParams.pid || 0,
      sort: reqParams.sort || 0,
      remark: reqParams.remark || '',
      role_key: reqParams.role_key || '',
      role_str: reqParams.role_str || ''
    };
    const sql = `INSERT INTO sys_dict (label, value, dictType, pid, sort, remark, createTime, role_key, role_str) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const result = await db.queryAsync(sql, [
      params.label, params.value, params.dictType, params.pid, params.sort, params.remark,
      new Date(), params.role_key || user.role_key, params.role_key ? params.role_str : user.role_str
    ]);
    res.send({ code: 200, data: result.insertId, msg: '新增成功' });
  } catch (error) {
    handleError(res, error);
  }
});

// 修改字典
router.post('/edit', async (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key === 'visitor') throw new Error('visitor权限不足');
    const reqParams = req.body;
    let params = {
      id: reqParams.id,
      label: reqParams.label,
      value: reqParams.value == 'undefined' || reqParams.value == 'null' ? '' : reqParams.value || '',
      dictType: reqParams.dictType,
      pid: reqParams.pid || 0,
      sort: reqParams.sort || 0,
      remark: reqParams.remark || '',
      role_key: reqParams.role_key || '',
      role_str: reqParams.role_str || ''
    };
    const sql = `UPDATE sys_dict SET label=?, value=?, dictType=?, pid=?, sort=?, remark=?, role_key=?, role_str=?, updateTime=? WHERE id=?`;
    const paramsArr = [
      params.label, params.value, params.dictType, params.pid, params.sort, params.remark,
      params.role_key || user.role_key, params.role_key ? params.role_str : user.role_str,
      new Date(), params.id
    ];
    const result = await db.queryAsync(sql, paramsArr);
    res.send({ code: 200, data: result.affectedRows, msg: '修改成功' });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
