/*
 * @Description: ------------ app entry -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-05 12:46:00
 * @LastEditors: 冬七 snows_l@163.com
 * @LastEditTime: 2026-01-04 10:36:06
 * @FilePath: \BLOG\src\main.ts
 */
import '@/assets/font/iconfont/iconfont.css';
import 'element-plus/theme-chalk/dark/css-vars.css';
import Loading from '@/directive/loading';
import store from '@/store/index';
import 'default-passive-events';
import moment from 'moment';
import { createApp } from 'vue';
import { CountTo } from 'vue3-count-to'; // 滚动数字插件
import Vue3FlipClock from 'vue3-flip-clock';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

import 'vue3-flip-clock/dist/style.css';
import App from './App.vue';
import './assets/style/main.scss';
import router from './router';
import { dispatchEventStroage } from './utils/common';
import { globalComponent, globalIcon } from './utils/regGlobalComponent';
moment.suppressDeprecationWarnings = true;

// 全局配置NProgress样式和速度等
NProgress.configure({ showSpinner: false });

const app = createApp(App);
app.component('CountTo', CountTo);
app.use(Vue3FlipClock);
app.use(globalIcon); // 全局注册 components/icon目录下的 图标组件 组件名：Icon + 图标名
app.use(globalComponent); // 全局注册 components/common目录下的 公共组件 组件名：组件名
app.use(dispatchEventStroage);
app.use(Loading);
app.use(store);
app.use(router);

app.mount('#app');

//md 预览
import VMdPreview from '@kangc/v-md-editor/lib/preview';
import '@kangc/v-md-editor/lib/style/preview.css';
import githubTheme from '@kangc/v-md-editor/lib/theme/github.js';
import '@kangc/v-md-editor/lib/theme/style/github.css';

//md 复制
import '@kangc/v-md-editor/lib/plugins/copy-code/copy-code.css';
import createCopyCodePlugin from '@kangc/v-md-editor/lib/plugins/copy-code/index';

// highlightjs
import hljs from 'highlight.js';

VMdPreview.use(githubTheme, {
  Hljs: hljs
});
VMdPreview.use(createCopyCodePlugin());
app.use(VMdPreview);
