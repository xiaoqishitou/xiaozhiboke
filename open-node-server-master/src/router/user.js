/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-04-15 14:29:31
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-01-13 14:55:12
 * @FilePath: \open-node-server\src\router\user.js
 */
const express = require('express');
const db = require('../utils/connDB');
const { verifyToken } = require('../utils/handleToken');
const { handleError } = require('../utils/common.js');
// 解密前端的加密密码
const { decryptPwd } = require('../utils/node-rsa');

const router = express.Router();

// 获取user列表
router.get('/list', (req, res) => {
  try {
    let token = req.cookies['bs-cookie'];
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    const { page = 1, size = 10, role, name } = req.query;
    let offset = (page - 1) * size;
    const conditions = [];
    const params = [];
    const countParams = [];

    if (name) {
      conditions.push('user_name LIKE ?');
      params.push(`%${name}%`);
      countParams.push(`%${name}%`);
    }
    if (role) {
      conditions.push('role = ?');
      params.push(parseInt(role));
      countParams.push(parseInt(role));
    }

    const whereClause = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';
    const lensql = `SELECT count('user_id') FROM sys_user${whereClause}`;
    const selectSql = `SELECT * FROM sys_user${whereClause} LIMIT ? OFFSET ?`;

    db.queryAsync(lensql, countParams)
      .then(count => {
        db.queryAsync(selectSql, [...countParams, parseInt(size), parseInt(offset)])
          .then(result => {
            let userList = result.results;
            let userNames = ['admin'];
            userList.forEach(item => {
              item.password = '******';
              if (user.role_key == 'visitor' && userNames.includes(item.user_name)) {
                item.user_name = '******';
              }
            });

            res.send({
              code: 200,
              data: userList,
              msg: 'success',
              total: count.results[0]["count('user_id')"]
            });
          })
          .catch(err => {
            handleError(res, err);
          });
      })
      .catch(err => {
        handleError(res, err);
      });
  } catch (error) {
    handleError(res, error);
  }
});

// 新增用户
router.post('/add', (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { user_name, password, role = 2, role_key = 'common', role_str = '普通用户', email, phonenumber, sex, nick_name } = req.body;
    db.queryAsync('SELECT * FROM sys_user WHERE user_name = ?', [user_name])
      .then(res2 => {
        if (res2.results.length > 0) {
          return res.send({
            code: 500,
            data: null,
            msg: '用户名已存在'
          });
        }

        const sql = `INSERT INTO sys_user (user_name, password, role, role_key, role_str, email, phonenumber, sex, nick_name, create_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`;
        const params = [user_name, password, role, roke_key, role_str, email, phonenumber, sex, nick_name, new Date()];

        db.queryAsync(sql, params)
          .then(result => {
            res.send({
              code: 200,
              data: result,
              msg: 'success'
            });
          })
          .catch(err => {
            handleError(res, err);
          });
      })
      .catch(err => {
        handleError(res, err);
      });
  } catch (error) {
    handleError(res, error);
  }
});

// 修改资料
router.put('/edit', (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { user_id, user_name, role, role_str, role_key, email, phonenumber, sex, nick_name } = req.body;
    const sql = `UPDATE sys_user SET role = ?, role_str = ?, role_key = ?, email = ?, phonenumber = ?, sex = ?, nick_name = ?, user_name = ?, update_time = ? WHERE user_id = ?;`;
    const params = [role, role_str, role_key, email, phonenumber, sex, nick_name, user_name, new Date(), user_id];

    db.queryAsync(sql, params)
      .then(result => {
        res.send({
          code: 200,
          data: [],
          msg: 'success'
        });
      })
      .catch(err => {
        handleError(res, err);
      });
  } catch (error) {
    handleError(res, error);
  }
});

// 修改密码
router.put('/pwd/edit', (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    const { user_id, new_password, old_password } = req.body;
    const pwdSql = `SELECT password FROM sys_user WHERE user_id = ?`;
    const pwdparams = [user_id];
    db.queryAsync(pwdSql, pwdparams)
      .then(pwd => {
        const userNewPassword = decryptPwd(old_password);
        const dbPwd = decryptPwd(pwd.results[0].password);
        if (userNewPassword !== dbPwd) {
          return res.send({
            code: 500,
            data: null,
            msg: '密码错误'
          });
        }
        const sql = `UPDATE sys_user SET password = ?, update_time = ? WHERE user_id = ?;`;
        const params = [new_password, new Date(), user_id];
        db.queryAsync(sql, params)
          .then(result => {
            res.send({
              code: 200,
              data: [],
              msg: 'success'
            });
          })
          .catch(err => {
            handleError(res, err);
          });
      })
      .catch(err => {
        handleError(res, err);
      });
  } catch (error) {
    handleError(res, error);
  }
});

// 删除
router.delete('/del/:id', (req, res) => {
  let token = req.cookies['bs-cookie'];
  try {
    const user = verifyToken(token);
    if (!user) throw new Error('JsonWebTokenError:token验证失败');
    if (user.role_key !== 'admin') throw new Error('ROLE_ERROR:权限不足');
    const { id } = req.params;
    if (id == 1 || id == 2) {
      return res.send({
        code: 500,
        data: null,
        msg: '不能删除系统内置管理员'
      });
    }
    const sql = `DELETE FROM sys_user WHERE user_id = ?`;
    const params = [id];

    db.queryAsync(sql, params)
      .then(result => {
        res.send({
          code: 200,
          data: [],
          msg: 'success'
        });
      })
      .catch(err => {
        handleError(res, err);
      });
  } catch (error) {
    handleError(res, error);
  }
});

// 获取个人信息 (重新拉取获取最新的数据)
router.get('/info', (req, res) => {
  if (req.cookies['bs-cookie']) {
    let token = req.cookies['bs-cookie'];
    try {
      const user = verifyToken(token);
      if (user) {
        const sql = `SELECT * FROM sys_user WHERE user_id = ?`;
        const params = [user.user_id];
        db.queryAsync(sql, params).then(result => {
          let user = result.results[0];
          user.password = '******';
          res.send({
            code: 200,
            data: user,
            msg: 'success'
          });
        });
      } else {
        res.status(200).send({ code: '401', msg: '登录失效，请重新登录' });
      }
    } catch (error) {
      res.status(200).send({ code: '401', msg: '登录失效，请重新登录' });
    }
  } else {
    res.status(200).send({ code: '401', msg: '登录失效，请重新登录' });
  }
});

module.exports = router;
