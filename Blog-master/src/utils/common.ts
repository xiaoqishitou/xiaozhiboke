/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-07 22:07:34
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-11 15:36:08
 * @FilePath: \BLOG\src\utils\common.ts
 */

import axios from 'axios';
import { ElMessage, ElNotification } from 'element-plus';
import moment from 'moment';
import { UAParser } from 'ua-parser-js';
import { useAppStore } from '@/store/app';

// 重写 localStorage 的 setItem 方法，派发自定义事件 用于监听 localStorage 的变化
export const dispatchEventStroage = () => {
  const signSetItem = localStorage.setItem;
  localStorage.setItem = function (key: string, val: string) {
    // 声明事件
    let setEvent = new Event('storageEvent');
    (setEvent as any).key = key;
    (setEvent as any).newValue = val;
    // 派发事件
    window.dispatchEvent(setEvent);
    signSetItem.call(this, key, val);
  };
};

// 根据QQ号获取QQ头像地址
export const getQQAvatar = (qq: string = '2466604994'): string => {
  return 'https://q1.qlogo.cn/g?b=qq&nk=' + encodeURIComponent(qq) + '&s=640';
};

// 判断当前视口是否小于 w 像素
const { body } = document;
export const isMobile = (w: number = 920): boolean => {
  const userAgent = window.navigator.userAgent.toLowerCase();
  const isMobileAgent =
    userAgent.includes('mobile') ||
    userAgent.includes('android') ||
    userAgent.includes('ios') ||
    userAgent.includes('iphone') ||
    userAgent.includes('ipad') ||
    userAgent.includes('ipod') ||
    userAgent.includes('phone');
  const rect = body.getBoundingClientRect();
  return rect.width < w || isMobileAgent;
};

// 设置网页标题
export const setDocmentTitle = (title: string): void => {
  document.title = title;
};

// 产生min~max之间的随机数
export const randomNum = (min: number = 1, max: number = 1): number => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};

// 复制文本到剪贴板
export const copyToClipboard = (data: { content?: string; text?: string; success?: (msg: string) => void; error?: (err: any) => void }): void => {
  if (document.execCommand('copy')) {
    const textArea = document.createElement('textarea');
    textArea.value = data.content || data.text || '';
    textArea.style.position = 'absolute';
    textArea.style.opacity = '0';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    if (!document.execCommand('copy')) {
      throw new Error('Copy command failed');
    }
    textArea.remove();
    data.success && data.success('success');
  } else {
    navigator.clipboard
      .writeText(data.content || data.text || '')
      .then(() => {
        data.success && data.success('success');
      })
      .catch(err => {
        data.error && data.error(err);
        console.error('Unable to copy text to clipboard', err);
      });
  }
};

// 获取后台管理URL
export const getBackstageurl = (): string => {
  return import.meta.env.VITE_BACKSTAGE_URL;
};

// 获取时间
export const getTime = (time: string | Date): string => {
  return moment(time).format('MM月DD日 HH:mm');
};

/**
 * @description 构造树型结构数据
 * @param { Array } data 数据源
 * @param { String } id id字段 默认 'id'
 * @param { String } parentId 父节点字段 默认 'parentId'
 * @param { String } children 孩子节点字段 默认 'children'
 * @returns { Array } 树型结构数据
 */
export function tranListToTree(data: any[], id: string = 'id', parentId: string = 'parentId', children: string = 'children'): any[] {
  let config = {
    id: id || 'id',
    parentId: parentId || 'parentId',
    childrenList: children || 'children'
  };
  var childrenListMap: { [key: string]: any[] } = {};
  var nodeIds: { [key: string]: any } = {};
  var tree: any[] = [];
  for (let d of data) {
    let parentKey = d[config.parentId];
    if (childrenListMap[parentKey] == null) {
      childrenListMap[parentKey] = [];
    }
    nodeIds[d[config.id]] = d;
    childrenListMap[parentKey].push(d);
  }
  for (let d of data) {
    let parentKey = d[config.parentId];
    if (nodeIds[parentKey] == null) {
      tree.push(d);
    }
  }
  for (let t of tree) {
    adaptToChildrenList(t);
  }
  function adaptToChildrenList(o: any) {
    if (childrenListMap[o[config.id]] !== null) {
      o[config.childrenList] = childrenListMap[o[config.id]];
    }
    if (o[config.childrenList]) {
      for (let c of o[config.childrenList]) {
        adaptToChildrenList(c);
      }
    }
  }
  function setLevel(t: any, level: number) {
    t.__level__ = level;
    if (!t.children || !t.children.length) return;
    t.children.forEach((t: any) => setLevel(t, level + 1));
  }
  tree.forEach((t: any) => setLevel(t, 0));
  return tree;
}

/**
 * @description 解析资源URL：如果已经是完整URL则直接返回，否则拼接服务器地址前缀
 * @param {string} url - 资源路径（可能是相对路径或完整URL）
 * @returns {string} 完整的可访问URL
 */
export const resolveUrl = (url: string): string => {
  if (!url) return '';
  // 如果已经是完整URL（http:// 或 https:// 开头）
  if (url.startsWith('http://') || url.startsWith('https://')) {
    // 需要通过后端代理转发的音乐URL（解决CORS和重定向问题）
    const needProxy =
      url.includes('api.xingzhige.com/QQMusicDemo') || // QQ音乐第三方API
      url.includes('music.163.com/song/media');         // 网易云音乐外链（播放链接）
    if (needProxy) {
      const appStore = useAppStore();
      const serverUrl = import.meta.env.VITE_CURRENT_ENV === 'dev'
        ? import.meta.env.VITE_DEV_BASE_SERVER
        : appStore.projectConfig.bsServerUrl;
      return serverUrl + '/musics/proxy?url=' + encodeURIComponent(url);
    }
    return url;
  }
  // 否则拼接服务器地址前缀
  const appStore = useAppStore();
  const serverUrl = import.meta.env.VITE_CURRENT_ENV === 'dev'
    ? import.meta.env.VITE_DEV_BASE_SERVER
    : appStore.projectConfig.bsServerUrl;
  return serverUrl + url;
};

// 获取图片Icon
export const getImgIcon = (name: string): string => {
  return new URL(`../assets/images/icon/${name}`, import.meta.url).href;
};

/**
 * 获取某个日期的农历
 * @param {string | Date} newDate 日期 年-月-日
 * @returns {string} 农历日期
 */
export const getLunar = (newDate: string | Date): string => {
  var nyear: number;
  var nmonth: number;
  var nday: number = -1;
  var nwday: number;
  var nhrs: number;
  var nmin: number;
  var nsec: number;
  var newDateObj = newDate ? new Date(newDate) : new Date();

  var lmonth: string;
  var lday: string;
  var lleap: boolean; // 农历参数

  function Draw(): string {
    NewTick();

    // 显示时间
    var s = nyear + '年' + nmonth + '月' + nday + '日 ' + '星期' + cweekday(nwday) + ' ' + shapetime(nhrs, nmin, nsec);
    s += ' 农历' + lmonth + '月' + lday; // 农历
    var lunar_month_day = lmonth + '月' + lday;
    return lunar_month_day;
  }

  function NewTick() {
    var noww = newDateObj || new Date();
    if (noww.getDate() != nday) {
      nyear = noww.getFullYear();
      nmonth = noww.getMonth() + 1;
      nwday = noww.getDay();
      nday = noww.getDate();

      getlunar(); // 获取农历
    }
    nhrs = noww.getHours();
    nmin = noww.getMinutes();
    nsec = noww.getSeconds();
  }

  // 辅助函数
  var hzWeek = new Array('日', '一', '二', '三', '四', '五', '六', '日');
  function cweekday(wday: number): string {
    return hzWeek[wday];
  }
  // function shapetime(vhrs: number, vmin: number, vsec: number): string {
  //   if (vsec <= 9) vsec = '0' + vsec;
  //   if (vmin <= 9) vmin = '0' + vmin;
  //   if (vhrs <= 9) vhrs = '0' + vhrs;
  //   return vhrs + ':' + vmin + ':' + vsec;
  // }
  function shapetime(vhrs: number, vmin: number, vsec: number): string {
    return vhrs.toString().padStart(2, '0') + ':' + vmin.toString().padStart(2, '0') + ':' + vsec.toString().padStart(2, '0');
  }

  // 农历函数开始
  var lunarInfo = new Array(
    0x04bd8,
    0x04ae0,
    0x0a570,
    0x054d5,
    0x0d260,
    0x0d950,
    0x16554,
    0x056a0,
    0x09ad0,
    0x055d2,
    0x04ae0,
    0x0a5b6,
    0x0a4d0,
    0x0d250,
    0x1d255,
    0x0b540,
    0x0d6a0,
    0x0ada2,
    0x095b0,
    0x14977,
    0x04970,
    0x0a4b0,
    0x0b4b5,
    0x06a50,
    0x06d40,
    0x1ab54,
    0x02b60,
    0x09570,
    0x052f2,
    0x04970,
    0x06566,
    0x0d4a0,
    0x0ea50,
    0x06e95,
    0x05ad0,
    0x02b60,
    0x186e3,
    0x092e0,
    0x1c8d7,
    0x0c950,
    0x0d4a0,
    0x1d8a6,
    0x0b550,
    0x056a0,
    0x1a5b4,
    0x025d0,
    0x092d0,
    0x0d2b2,
    0x0a950,
    0x0b557,
    0x06ca0,
    0x0b550,
    0x15355,
    0x04da0,
    0x0a5b0,
    0x14573,
    0x052b0,
    0x0a9a8,
    0x0e950,
    0x06aa0,
    0x0aea6,
    0x0ab50,
    0x04b60,
    0x0aae4,
    0x0a570,
    0x05260,
    0x0f263,
    0x0d950,
    0x05b57,
    0x056a0,
    0x096d0,
    0x04dd5,
    0x04ad0,
    0x0a4d0,
    0x0d4d4,
    0x0d250,
    0x0d558,
    0x0b540,
    0x0b6a0,
    0x195a6,
    0x095b0,
    0x049b0,
    0x0a974,
    0x0a4b0,
    0x0b27a,
    0x06a50,
    0x06d40,
    0x0af46,
    0x0ab60,
    0x09570,
    0x04af5,
    0x04970,
    0x064b0,
    0x074a3,
    0x0ea50,
    0x06b58,
    0x05ac0,
    0x0ab60,
    0x096d5,
    0x092e0, // 1990
    0x0c960,
    0x0d954,
    0x0d4a0,
    0x0da50,
    0x07552,
    0x056a0,
    0x0abb7,
    0x025d0,
    0x092d0,
    0x0cab5,
    0x0a950,
    0x0b4a0,
    0x0baa4,
    0x0ad50,
    0x055d9,
    0x04ba0,
    0x0a5b0,
    0x15176,
    0x052b0,
    0x0a930,
    0x07954,
    0x06aa0,
    0x0ad50,
    0x05b52,
    0x04b60,
    0x0a6e6,
    0x0a4e0,
    0x0d260,
    0x0ea65,
    0x0d530,
    0x05aa0,
    0x076a3,
    0x096d0,
    0x04bd7,
    0x04ad0,
    0x0a4d0,
    0x1d0b6,
    0x0d250,
    0x0d520,
    0x0dd45,
    0x0b5a0,
    0x056d0,
    0x055b2,
    0x049b0,
    0x0a577,
    0x0a4b0,
    0x0aa50,
    0x1b255,
    0x06d20,
    0x0ada0,
    0x14b63
  );

  function lYearDays(y: number): number {
    var i,
      sum = 348;
    for (i = 0x8000; i > 0x8; i >>= 1) sum += lunarInfo[y - 1900] & i ? 1 : 0;
    return sum + leapDays(y);
  }

  function leapDays(y: number): number {
    if (leapMonth(y)) return lunarInfo[y - 1900] & 0x10000 ? 30 : 29;
    else return 0;
  }

  function leapMonth(y: number): number {
    return lunarInfo[y - 1900] & 0xf;
  }

  function monthDays(y: number, m: number): number {
    return lunarInfo[y - 1900] & (0x10000 >> m) ? 30 : 29;
  }

  class Lunar {
    year: number;
    month: number;
    day: number;
    isLeap: boolean;

    constructor(y: number, m: number, d: number) {
      var i,
        leap = 0,
        temp = 0;
      var offset = (Date.UTC(y, m, d) - Date.UTC(1900, 0, 31)) / 86400000;
      for (i = 1900; i < 2050 && offset > 0; i++) {
        temp = lYearDays(i);
        offset -= temp;
      }
      if (offset < 0) {
        offset += temp;
        i--;
      }
      this.year = i;
      leap = leapMonth(i);
      this.isLeap = false;
      for (i = 1; i < 13 && offset > 0; i++) {
        if (leap > 0 && i == leap + 1 && this.isLeap == false) {
          --i;
          this.isLeap = true;
          temp = leapDays(this.year);
        } else {
          temp = monthDays(this.year, i);
        }
        if (this.isLeap == true && i == leap + 1) this.isLeap = false;
        offset -= temp;
      }
      if (offset == 0 && leap > 0 && i == leap + 1) {
        if (this.isLeap) {
          this.isLeap = false;
        } else {
          this.isLeap = true;
          --i;
        }
      }
      if (offset < 0) {
        offset += temp;
        --i;
      }
      this.month = i;
      this.day = offset + 1;
    }
  }

  var nStr1 = new Array('', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二');
  var nStr2 = new Array('初', '十', '廿', '卅', '□');

  function GetcDay(d: number): string {
    var s: string;
    switch (d) {
      case 10:
        s = '初十';
        break;
      case 20:
        s = '二十';
        break;
      case 30:
        s = '三十';
        break;
      default:
        s = nStr2[Math.floor(d / 10)];
        s += nStr1[d % 10];
        break;
    }
    return s;
  }

  function GetcMon(m: number): string {
    if (m == 1) return '正';
    else return nStr1[m];
  }

  // function getlunar() {
  //   var lObj = new Lunar(nyear, nmonth - 1, nday);
  //   lmonth = GetcMon(lObj.month);
  //   lday = GetcDay(lObj.day);
  //   lleap = lObj.isLeap;
  //   if (lleap == 1) {
  //     lmonth = '闰' + lmonth;
  //   }
  // }
  function getlunar() {
    var lObj = new Lunar(nyear, nmonth - 1, nday);
    lmonth = GetcMon(lObj.month);
    lday = GetcDay(lObj.day);
    lleap = lObj.isLeap;
    if (lleap) {
      lmonth = '闰' + lmonth;
    }
  }

  // 农历函数结束
  return Draw();
};

/**
 * @description 根据文件名获取在线文件地址获取在线图片
 * @param { string | number } name 名称 不传 随机获取 /imgs/bg-webp 下 webp格式图片
 * @param { string } folder 文件夹名称
 * @param { string } suffix 文件后缀
 * @returns { string } 图片地址
 */
export const getOnlineImgUrl = (name?: string | number, folder?: string, suffix?: string): string => {
  const appStore = useAppStore();
  const assetsPrefix = appStore.projectConfig.assetsPrefix;
  const bgMaxLen = appStore.projectConfig.bgImgEnd;
  const bgImgStart = appStore.projectConfig.bgImgStart;

  let reName = '';
  if (name) {
    reName = name.toString();
  } else {
    reName = randomNum(bgImgStart, bgMaxLen).toString();
    appStore.SET_BG_INDEX(reName);
  }
  const reFolder = folder || '/imgs/bg-webp';
  const reSuffix = suffix || 'webp';
  return assetsPrefix + reFolder + '/' + reName + '.' + reSuffix;
};

// 下载阅览地址的文件
export const downloadFileOfPreviewUrl = (url: string, filename: string): void => {
  fetch(url)
    .then(response => response.blob())
    .then(blob => {
      // 创建一个隐藏的<a>标签
      const blobUrl = URL.createObjectURL(blob);
      const a = window.document.createElement('a');
      a.setAttribute('target', '_blank');
      a.setAttribute('download', filename); // 如果服务器端设置了CORS策略，可能需要设置正确的响应头以允许跨域下载
      a.href = blobUrl;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click(); // 模拟点击事件，开始下载
      document.body.removeChild(a); // 下载完成后移除<a>标签
    });
};

// 反馈提示
export const CustomMessage = (config: { type?: string; title?: string; icon?: string; msg?: string; message?: string; customClass?: string }): void => {
  let defaultConfig = {
    type: 'success',
    title: '',
    icon: '',
    msg: '操作成功'
  };

  if (!isMobile()) {
    ElNotification({
      type: (config.type == 'welcome' ? '' : config.type || defaultConfig.type) as 'success' | 'warning' | 'info' | 'error' | '',
      title: config.title || defaultConfig.title,
      message: config.msg || config.message || defaultConfig.msg,
      offset: 80
    } as Parameters<typeof ElNotification>[0]);
  } else {
    ElMessage({
      type: (config.type || defaultConfig.type) as 'success' | 'warning' | 'info' | 'error',
      message: config.msg || config.message || defaultConfig.msg,
      offset: 31,
      center: true,
      plain: true,
      icon: config.icon || defaultConfig.icon,
      customClass: config.customClass || ''
    } as Parameters<typeof ElMessage>[0]);
  }
};

// 检测违禁词
export const checkForbiddenWord = (str: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    axios
      .get('https://v.api.aa1.cn/api/api-mgc/index.php?msg=' + str, {
        headers: { 'Content-Type': 'application/json' }
      })
      .then(response => {
        resolve(response.data);
      })
      .catch(error => {
        resolve({ code: 200, desc: '暂无敏感词' });
      });
  });
};

// 使用 navigator 对象获取设备信息
export const getDeviceInfo = (): any => {
  const userAgent = navigator.userAgent;
  // 可以解析 userAgent 字符串来获取更详细的信息，例如使用正则表达式或库如 ua-parser-js
  const parser = new UAParser(userAgent);
  const deviceInfo = parser.getResult();
  return deviceInfo;
};
