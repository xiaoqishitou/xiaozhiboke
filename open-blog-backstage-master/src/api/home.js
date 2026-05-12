/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-07-02 17:31:52
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-07-02 20:18:06
 * @FilePath: /webseteUI/WebsiteUI/src/api/home.js
 */
import request from '@/utils/request';

// 获取首页统计
export function getTotal(data) {
  return request({
    url: '/home/count',
    method: 'get',
    params: data
  });
}

// 获取近年年收入
export function getWageCurrentYear(data) {
  return request({
    url: '/home/yearIncome',
    method: 'get',
    params: data
  });
}

// 获取人情来往
export function getFavorsList(data) {
  return request({
    url: '/home/favors/list',
    method: 'get',
    params: data
  });
}

// 博客统计（用户数、文章数、评论数等）
export function getBlogStats() {
  return request({ url: '/home/blogStats', method: 'get' });
}

// 按月统计文章数量（近12个月）
export function getArticleMonthlyStats() {
  return request({ url: '/home/articleMonthlyStats', method: 'get' });
}

// 评论类型分布（饼图）
export function getCommentTypeDist() {
  return request({ url: '/home/commentTypeDist', method: 'get' });
}

// 用户角色分布（饼图）
export function getUserRoleDist() {
  return request({ url: '/home/userRoleDist', method: 'get' });
}

// 近7天每日评论趋势
export function getCommentTrend() {
  return request({ url: '/home/commentTrend', method: 'get' });
}
