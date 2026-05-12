/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-02-05 14:31:26
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-02-06 15:10:54
 * @FilePath: \BLOG\src\api\common.ts
 */
// src/api/common.ts
import request from '@/utils/request';

// 获取字典
export function getDict(data: Record<string, any>): Promise<any> {
  return request({
    url: '/dict/detail',
    method: 'get',
    params: data
  });
}

// 获取项目配置
export function getProjectConfig(): Promise<any> {
  return request({
    url: '/config/blog/info',
    method: 'get'
  });
}

// 新增博客访问量
export function addBlogVisit(data: Record<string, any>): Promise<any> {
  return request({
    url: '/blog/visit/add',
    method: 'get',
    params: data
  });
}

// 获取博客访问量
export function getBlogVisit(): Promise<any> {
  return request({
    url: '/blog/visit/total',
    method: 'get'
  });
}

// 获取博客访问量列表
export function getBlogVisitList(data: Record<string, any>): Promise<any> {
  return request({
    url: '/log/province',
    method: 'get',
    params: data
  });
}

// 最新访问记录
export function getLatestVisit(data: Record<string, any>): Promise<any> {
  return request({
    url: '/log/list',
    method: 'get',
    params: data
  });
}

// 获取月度访问量
export function getBlogVisitByType(data: Record<string, any>): Promise<any> {
  return request({
    url: '/blog/visit/totalByType',
    method: 'get',
    params: data
  });
}

// 根据url获取网站信息
export function getWebsiteInfo(url: string): Promise<any> {
  return request({
    url: `/utils/website-info?url=${url}`,
    method: 'get'
  });
}

// 获取访问信息
export function getVisitInfo(): Promise<any> {
  return request({
    url: '/utils/visit-info',
    method: 'get'
  });
}

// 获取舔狗日记
export function getDoglog(): Promise<any> {
  return request({
    url: '/utils/dog',
    method: 'get'
  });
}


// 获取访问信息
/**
 *
 * @param {*} data
 * @param {number} data.qq - qq号
 * @param {boolean} data.isAuth - 是否获取qq等级信息
 * @returns {Promise<any>}
 */
export function getQQInfo(data: { qq: number; isAuth?: boolean }): Promise<any> {
  return request({
    url: '/utils/qq-info',
    method: 'get',
    params: data
  });
}
