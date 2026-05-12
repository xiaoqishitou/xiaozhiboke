/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-03-24 10:22:55
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-11 16:26:23
 * @FilePath: \BLOG\src\store\app.js
 */
import { getMusicList } from '@/api/music';
import { projectDefaultConfig } from '@/config/defaultConfig';
import { getDark } from '@/utils/theme';
import { resolveUrl } from '@/utils/common';
import { defineStore } from 'pinia';
export const useAppStore = defineStore('app', {
  state: () => {
    return {
      isDark: getDark(),
      articleDict: [],
      musicDict: [],
      playerTop: false,
      musicList: [],
      isFullSreen: false,
      currentBgName: 84,
      isAutoToggleBg: true,
      toggleBgTime: 5, // toggleBgTime 单位：分钟
      projectConfig: { ...projectDefaultConfig },
      visitInfo: {},
      qqInfo: {},
      user: {},
      commentTypeMap: {},
      localVisitDate: '' // 本机 BLOG访问日期(用于统计当日本机是否访问过)
    };
  },

  actions: {
    // 设置主题
    SET_DARK(payload) {
      this.isDark = payload;
    },
    // 设置文章字典
    SET_ARTICLE_DICT(payload) {
      this.articleDict = payload;
    },
    // 设置音乐字典
    SET_MUSIC_DICT(payload) {
      this.musicDict = payload;
    },
    // 设置音乐列表
    SET_MUSIC_LIST(payload) {
      this.musicList = payload;
    },
    // 设置全屏状态
    SET_FULL_SCREEN(payload) {
      this.isFullSreen = payload;
    },
    // 设置当前背景图索引
    SET_BG_INDEX(payload) {
      this.currentBgName = payload;
    },
    // 设置是否置顶🔝音乐播放器
    SET_PLAYER_TOP(payload) {
      this.playerTop = payload;
    },
    // 设置是否自动切换背景图
    SET_AUTO_TOGGLE_BG(payload) {
      this.isAutoToggleBg = payload;
    },
    // 设置切换背景图时间
    SET_TOGGLE_BG_TIME(payload) {
      this.toggleBgTime = payload;
    },

    // 设置本机访问日期
    SET_LOCAL_VISIT_DATE(payload) {
      this.localVisitDate = payload;
    },

    SET_VISIT_INFO(payload = {}) {
      this.visitInfo = payload;
    },

    SET_QQ_INFO(payload = {}) {
      this.qqInfo = payload;
    },

    SET_COMMENT_TYPE_DICT(payload = { time: '2025-10-10' }) {
      this.commentTypeMap = payload;
    },

    SET_USER(payload = {}) {
      let paramskeys = Object.keys(payload);
      for (let key of paramskeys) {
        this.user[key] = payload[key] ? payload[key] : '';
      }
    },

    // 设置项目配置
    SET_PROJECTCONFIG(payload) {
      let paramskeys = Object.keys(payload);
      for (let key of paramskeys) {
        if (key == 'watermark') {
          this.projectConfig[key] = payload[key] ? payload[key] : '';
        } else {
          this.projectConfig[key] = payload[key] ? payload[key] : projectDefaultConfig[key];
        }
      }
    },

    // 获取所有的音乐列表
    GET_MUSIC_LIST() {
      getMusicList({ isUnPage: false }).then(res => {
        let list = [];
        if (res.code === 200) {
          list = res.data.map(item => {
            let cover = '';
            if (item.cover) cover = resolveUrl(item.cover);
            return {
              id: item.id,
              title: item.title,
              artist: item.artist,
              type: item.type,
              img: cover,
              src: resolveUrl(item.src)
            };
          });
          this.SET_MUSIC_LIST(list);
        }
      });
    }
  },

  persist: {
    enabled: true,
    strategies: [
      {
        key: '_LOCAL_APP',
        storage: localStorage,
        paths: [
          'isDark',
          'articleDict',
          'musicDict',
          'isFullSreen',
          'musicList',
          'projectConfig',
          'currentBgName',
          'isAutoToggleBg',
          'toggleBgTime',
          'localVisitDate',
          'visitInfo',
          'qqInfo',
          'user',
          'commentTypeMap'
        ] //指定要长久化的字段
      }
    ]
  }
});
