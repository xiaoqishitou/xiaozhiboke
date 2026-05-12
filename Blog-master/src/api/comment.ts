/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-02-05 14:31:26
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-11 15:59:39
 * @FilePath: \BLOG\src\api\comment.ts
 */
// src/api/comment.ts
import request from '@/utils/request';

// 获取评论列表
export function getCommentList(data: Record<string, any>): Promise<any> {
  return request({
    url: '/comment/list',
    method: 'get',
    params: {
      ...data,
      isCheck: 1
    }
  });
}

// 获取评论列表
export function getCommentList2(data: Record<string, any>): Promise<any> {
  return request({
    url: '/comment/list2',
    method: 'get',
    params: {
      ...data,
      isCheck: 1
    }
  });
}

// 获取 弹幕 列表
export function getDanmuList(): Promise<any> {
  return request({
    url: '/comment/danmu',
    method: 'get'
  });
}

// 新增留言板
export function addComment(data: Record<string, any>): Promise<any> {
  return request({
    url: '/comment/add',
    method: 'post',
    data
  });
}

// 点赞
export function addLike(data: Record<string, any>): Promise<any> {
  return request({
    url: '/comment/like',
    method: 'post',
    data
  });
}
