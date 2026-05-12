/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-01-13 12:33:53
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-01-13 12:34:19
 * @FilePath: \BLOG\src\api\donate.js
 */
import request from '@/utils/request';

// 获取文章列表
export function getDonateList(data: Record<string, any>): Promise<any> {
  return request({
    url: '/donate/list',
    method: 'get',
    params: data
  });
}
