/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-03-24 11:01:38
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-20 16:58:28
 * @FilePath: \Backstage\WebsiteUI\src\permission.js
 */
import router from '@/router';
import { useAppStore } from '@/store/common';
// import { getToken } from '@/utils/auth';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { local } from './utils/cache';
import { generateRoutes } from './utils/common';

NProgress.configure({ showSpinner: false });

// 白名单
export const whiteList = ['/login', '/register', '/resetpwd', '/view'];

// 路由前置守卫 (移动与pc路由的分离) isAdd: 是否已经添加路由
function routeNext(to, next, store, isAdd) {
  if (to.path === '/login' || to.path === '/') {
    next({ path: '/view' });
  } else {
    if (isAdd) {
      next({ ...to, replace: true });
    } else {
      next();
    }
    // 确保 isLoadingRouter 状态为 true，避免重复加载路由
    store.isLoadingRouter = true;
  }
}

// 路由后置守卫
router.beforeEach((to, from, next) => {
  local.set('CURREN_PATH', to.path);
  NProgress.start();
  // if (getToken()) {
  const store = useAppStore();
  // 是否已经登录（是否有用户信息）
  if (store.GET_ISLOGIN()) {
    // 白名单
    if (!store.isLoadingRouter && whiteList.indexOf(to.path) === -1) {
      store.GET_USER_INFO();
      store.GET_USER_MENU().then(res => {
        // 检查 res 是否为数组
        if (!Array.isArray(res)) {
          console.error('获取菜单失败: 菜单数据格式错误');
          store.isLoadingRouter = true;
          routeNext(to, next, store);
          return;
        }
        
        const menus = generateRoutes(res);
        // pc菜单权限
        if (menus && menus.length > 0 && menus[0].children && menus[0].children.length) {
          menus.forEach((item, index) => {
            item.children &&
              item.children.forEach(subItem => {
                router.addRoute(index == 0 ? 'RouterView' : 'mRouterView', subItem);
              });
          });
          if (!router.hasRoute('NotFound')) {
            router.addRoute({
              name: 'NotFound',
              path: '/:pathMatch(.*)*',
              redirect: '/404'
            });
          }
          // 添加了路由
          routeNext(to, next, store, true);
        } else {
          // 即使菜单为空，也允许访问静态路由
          store.isLoadingRouter = true;
          routeNext(to, next, store);
        }
      }).catch(error => {
        // 即使获取菜单失败，也允许访问静态路由
        console.error('获取菜单失败:', error);
        store.isLoadingRouter = true;
        routeNext(to, next, store);
      });
    } else {
      routeNext(to, next, store);
    }
  } else {
    if (whiteList.indexOf(to.path) !== -1) {
      // 在免登录白名单，直接进入
      next();
    } else {
      if (to.path === '/') {
        next({ path: '/view' });
      } else {
        next(`/login?redirect=${to.fullPath}`); // 否则全部重定向到登录页
      }
    }
  }
});

router.afterEach(() => {
  NProgress.done();
});
