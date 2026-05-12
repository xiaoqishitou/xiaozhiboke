/*
 * @Description: ------ 文件描述 ------
 * @Creater: snows_l snows_l@163.com
 * @Date: 2023-04-15 19:20:21
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-20 13:03:34
 * @FilePath: \Backstage\Server\src\utils\handleToken.js
 */

// 用于处理token
const jwt = require('jsonwebtoken');
// 获取.env中的环境变量
const crypto = require('crypto');
const dotenv = require('dotenv').config({ path: './.env' });
const jwtKey = process.env.APP_JWTKEY;

// 生成随机密钥
function generateSecretKey(length = 64) {
  return crypto.randomBytes(length).toString('base64').slice(0, length);
}

/**
 * @description: 生成token
 * @param { Object } params 用户登录数据
 * @param { Number } time token过期时间（不传默认三天）
 * @return { String } token 生成之后的token
 */
// expiresIn 可以是如 '1h', '10m', '10s' 这样的字符串，或者是一个 Date 对象，或者是一个数字表示的秒数。
function generateToken(params, time = 60 * 60 * 24 * 3) {
  return jwt.sign({ ...params }, jwtKey, { expiresIn: time });
}

/**
 * @description: 解密token/验证token是否有效 ==> 返回对象说明解密成功token有效/返回false说明token失效
 * @param { String } token
 * @return { Object ｜ Boolean } Object：有效  Boolean:false :失效
 */
function verifyToken(token) {
  try {
    return jwt.verify(token, jwtKey);
  } catch (error) {
    return false;
  }
}

module.exports = {
  generateToken,
  verifyToken,
  generateSecretKey
};
