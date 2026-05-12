/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-03-24 10:22:55
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-23 17:25:07
 * @FilePath: \Backstage\WebsiteUI\src\store\common.js
 */
import { getInfo, getMenu, login, logout } from '@/api/login';
import { usePGCStore } from '@/store/projectGloabalConfig';
// import { getToken, removeToken, setToken } from '@/utils/auth';
import { local, session } from '@/utils/cache';
import { defineStore } from 'pinia';

export const useAppStore = defineStore('app', {
  state: () => {
    return {
      // token: getToken(),
      user: {},
      avatar: '',
      menu: [],
      isLoadingRouter: false,
      isScreenFull: false,
      isMusicPlaying: false,
      currentPlayingMusicId: ''
    };
  },

  actions: {
    SET_TOKEN(token) {
      this.token = token;
    },
    SET_USER(user) {
      this.user = user;
    },
    SET_AVATAR(path) {
      this.avatar = path;
    },
    SET_MENU(menu) {
      this.menu = menu;
    },
    SET_ISLOADINGROUTER(flag) {
      this.isLoadingRouter = flag;
    },

    SET_ISSCREENFULL(flag) {
      this.isScreenFull = flag;
    },

    SET_ISMUSICPLAYING(flag) {
      this.isMusicPlaying = flag;
    },
    SET_CURRENTPLAYINGMUSICID(id) {
      this.currentPlayingMusicId = id;
    },

    // 获取是否登录
    GET_ISLOGIN() {
      return !!(this.user && this.user.user_id && this.user.role);
    },

    // 登录
    LOGIN(data) {
      return new Promise((resolve, reject) => {
        login(data)
          .then(res => {
            // this.SET_TOKEN(res.token); // store
            // setToken(res.token); // cookie
            this.GET_USER_INFO();
            resolve();
          })
          .catch(err => {
            reject(err);
          });
      });
    },
    // 获取用户信息
    GET_USER_INFO() {
      return new Promise((resolve, reject) => {
        getInfo()
          .then(res => {
            this.SET_USER(res.data.user);
            this.SET_AVATAR(
              import.meta.env.VITE_CURRENT_ENV == 'dev' ? import.meta.env.VITE_DEV_BASE_SERVER + res.data.user.avatar : import.meta.env.VITE_PROD_BASE_SERVER + res.data.user.avatar
            );
            if (res.data.user.app_config) {
              let config = res.data.user.app_config;
              if (config.includes('&quot;')) config = config.replace(/&quot;/g, '"');
              usePGCStore().updateConfig(JSON.parse(config));
            }
            resolve();
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    // 获取用户菜单
    GET_USER_MENU() {
      return new Promise((resolve, reject) => {
        getMenu()
          .then(res => {
            this.SET_MENU(res.data);
            resolve(res.data);
          })
          .catch(error => {
            reject(error);
          });
      });
    },

    // 退出登录
    Logout() {
      return new Promise((resolve, reject) => {
        logout().then(res => {
          if (res.code === 200) {
            session.clear();
            local.clear();
            this.SET_MENU([]);
            this.SET_TOKEN('');
            this.SET_AVATAR('');
            this.SET_USER({});
            // removeToken();
            resolve();
            this.SET_ISLOADINGROUTER(false);
          }
        });
      });
    },

    // 获取侧边栏菜单
    getSilderMenu() {
      return this.menu && this.menu.length > 0 && this.menu[0].children ? this.menu[0].children : [];
    }
  },

  persist: {
    enabled: true,
    strategies: [
      {
        key: '__LOCAL__USER_INFO',
        storage: localStorage,
        // paths: ['token', 'user', 'avatar', 'menu'] //指定要长久化的字段
        paths: ['user', 'avatar', 'menu'] //指定要长久化的字段
      }
    ]
  }
});
