/*
 * @Description: ------------ app 初始化文件 -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-09-06 21:35:24
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-01-08 16:05:27
 * @FilePath: \BLOG\src\init.ts
 */
import { autoToggleTheme } from './utils/theme';
import { getDeviceInfo } from './utils/common';
import { useAppStore } from '@/store/app';

export default function init() {
  // 根据时间 自动切换主题
  autoToggleTheme();
  // 重置播放状态
  localStorage.setItem('isPlaying', 'false');
  const store = useAppStore();
  // 监听是否离开网页
  const preFix = store.projectConfig.title
  window.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      document.title = "☂ 咦，舍得回来了！｜ " + preFix;
    } else {
      document.title = "☂ 瓜皮人呢！还不回来？｜ " + preFix;
    }
  });

  // android点击手机物理返回键退出app bug解决
  document.addEventListener('plusready', function () {
    plus.key.addEventListener(
      'backbutton',
      function () {
        window.history.go(-1);
      },
      false
    );
  });

  // 如果是ip访问，直接跳转到域名
  // ip网址 正则
  let ipRegex = /(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)/;
  let href = window.location.href;
  if ((ipRegex.test(href) || href.includes('localhost')) && import.meta.env.MODE == 'production') {
    window.location.href = import.meta.env.VITE_BLOG_URL + window.location.pathname + window.location.search;
  }

  getDeviceInfo();
}
