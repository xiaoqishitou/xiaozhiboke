/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-03-28 15:20:41
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-23 14:53:37
 * @FilePath: \Backstage\WebsiteUI\src\api\common.js
 */
import request from '@/utils/request';

/**
 * @description: 公共上传接口
 * @param {*} file 上传的文件
 * @param {*} dir 上传到服务器哪个目录 如：/upload/image
 * @returns
 */
// 公共上上传接口「上传图片」
export function uploadFile(file, dir, name = '') {
  const namePrefix = dir ? dir.split('/')[dir.split('/').length - 1] : 'common';
  let ext = file.name.split('.')[file.name.split('.').length - 1];
  if (!ext) ext = file.type.split('/')[1];
  let fileName = namePrefix + '_.' + ext;
  if (name) fileName = namePrefix + '_' + name + '_.' + ext;
  const formData = new FormData();
  formData.append('file', file, fileName);
  formData.append('dir', dir);

  return request({
    url: '/upload/file',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}

// 修改项目配置
export function updateProjectConfig(data) {
  return request({
    url: '/sys/appconfig/update',
    method: 'post',
    data
  });
}

// 修改基本信息
export function updateUserInfo(data) {
  return request({
    url: '/sys/updateInfo',
    method: 'post',
    data
  });
}
