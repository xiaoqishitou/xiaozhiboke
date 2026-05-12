/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-04-15 10:09:54
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-22 16:23:29
 * @FilePath: /BLOG/src/config/config.ts
 */
//讯飞星火认知大模型参数配置
// ⚠️ 安全提醒：生产环境请通过 .env 环境变量注入密钥，不要将真实密钥提交到代码仓库
export const sparkConfig = {
  APPID: import.meta.env.VITE_SPARK_APPID || '',
  APISecret: import.meta.env.VITE_SPARK_API_SECRET || '',
  APIKey: import.meta.env.VITE_SPARK_API_KEY || '',
  VERSION: 'v3.5' //配置成自己应用的服务版本
};
