/*
 * @Description: ------ node连接并操作mysql封装 ------
 * @Creater: snows_l snows_l@163.com
 * @Date: 2023-04-12 15:38:57
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-11-21 14:31:05
 * @FilePath: /backstage/Server/src/utils/connDB.js
 */
const moment = require('moment');
const dotenv = require('dotenv').config({ path: './.env' });

// 优先从环境变量读取数据库配置，如未配置则回退到 db.config.json
function getDbConfig() {
  if (process.env.DB_HOST) {
    return {
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE
    };
  }
  return require('../../db.config.json');
}

class DBPool {
  constructor() {
    this.mysql = require('mysql');
    this.config = getDbConfig();
    //1.创建mysql连接对象
    this.pool = this.mysql.createPool({ ...this.config, charset: 'utf8mb4' });
  }
  query(sql, params, callBack) {
    //2.打开
    this.pool.getConnection((err, connection) => {
      if (err) {
        // console.log('数据库连接失败', err);
        throw err;
      }
      // console.log('数据库连接成功');
      // 3.执行sql查询
      connection.query(sql, params, (err, results, fields) => {
        // 4.释放连接回连接池
        connection.release();
        if (err) {
          // console.log('数据库操作失败');
          throw err;
        }
        // console.log('数据库操作成功');
        callBack && callBack({ results, fields });
      });
    });
  }

  queryAsync(sql, params) {
    const self = this;
    return new Promise((resolve, reject) => {
      //2.获取连接
      this.pool.getConnection((err, connection) => {
        if (err) {
          console.log('数据库连接失败', err);
          reject(err);
          return;
        }
        // console.log('数据库连接成功');
        //3.执行sql查询
        if (process.env.NODE_ENV === 'development') {
          console.log(moment().format('YYYY-MM-DD HH:mm:ss'), { sql, params });
        }
        connection.query(sql, params, (err, results, fields) => {
          connection.release(); // 释放连接回连接池
          if (err) {
            console.log('数据库操作失败', err);
            reject(err);
            return;
          }
          // console.log('数据库操作成功');
          resolve({
            results,
            fields
          });
        });
      });
    });
  }
}

module.exports = new DBPool();
