/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-18 18:48:08
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-11 16:03:15
 * @FilePath: \BLOG\src\api\device.js
 */
import request from '@/utils/request';

// 获取文章列表
export function getDeviceList(data: Record<string, any>): Promise<any> {
  return request({
    url: '/device/list',
    method: 'get',
    params: data
  });
}
