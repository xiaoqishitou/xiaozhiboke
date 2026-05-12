<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-05 18:08:27
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-03 16:27:16
 * @FilePath: \BLOG\src\Layout\Menu.vue
-->
<template>
  <ul class="nav-list-wrap nav-list" v-if="!isMobile">
    <template v-for="menus in menuList" :key="menus.path">
      <template v-if="menus.children">
        <li class="nav-item pointer one-level">
          <div
            @click="handleTo(menus)"
            class="nav-item-content-wrap"
            :class="{ disabled: menus.meta.disabled, hasChild: menus.children.length, 'menus-active': state.activeMemu.includes(menus.path) }">
            <img class="icon-img" v-if="menus.meta.img" :src="getImgIcon(menus.meta.img)" />
            <span class="iconfont" v-else-if="menus.meta.textIcon">{{ menus.meta.textIcon }}</span>
            <i v-else class="iconfont" :class="menus.meta.icon"></i>
            <span class="nav-title">{{ menus.meta.title }}</span>
            <i style="font-size: 18px; margin-left: 4px; transform: scale(0.5); width: 8px" class="iconfont icon-down icon-icon_on_the_down"></i>
          </div>
          <ul class="nav-list-sub-contetn">
            <li class="nav-item-sub nav-item two-level pointer" :class="{ disabled: menu.meta.disabled }" v-for="menu in menus.children" :key="menu.path" @click="handleTo(menu)">
              <div class="nav-item-content-wrap" :class="{ 'menus-active': state.activeMemu.includes(menus.path) }">
                <img class="icon-img" v-if="menu.meta.img" :src="getImgIcon(menu.meta.img)" />
                <span class="iconfont" v-else-if="menu.meta.textIcon">{{ menu.meta.textIcon }}</span>
                <i v-else class="iconfont" :class="menu.meta.icon"></i>
                <span class="nav-title">{{ menu.meta.title }}</span>
              </div>
            </li>
          </ul>
        </li>
      </template>
      <li v-else class="nav-item one-level" :class="{ disabled: menus.meta.disabled }" @click="handleTo(menus)">
        <div class="nav-item-content-wrap">
          <img class="icon-img" v-if="menus.meta.img" :src="getImgIcon(menus.meta.img)" />
          <span class="iconfont" v-else-if="menus.meta.textIcon">{{ menus.meta.textIcon }}</span>
          <i v-else class="iconfont" :class="menus.meta.icon"></i>
          <span class="nav-title">{{ menus.meta.title }}</span>
        </div>
      </li>
    </template>
  </ul>
  <ul class="m-nav-list-wrap disabled-wrap" v-else>
    <template v-for="menus in menuList" :key="menus.path">
      <template v-if="menus.children">
        <li class="nav-item pointer one-level">
          <div class="nav-item-content-wrap" @click="handleTo(menus)" :class="{ disabled: menus.meta.disabled }">
            <img class="icon-img" v-if="menus.meta.img" :src="getImgIcon(menus.meta.img)" />
            <span class="iconfont" v-else-if="menus.meta.textIcon">{{ menus.meta.textIcon }}</span>
            <i v-else class="iconfont" :class="menus.meta.icon"></i>
            <span class="nav-title">{{ menus.meta.title }}</span>
          </div>
          <ul class="m-nav-list-sub-contetn disabled-wrap">
            <li class="nav-item-sub two-level nav-item pointer" :class="{ disabled: menu.meta.disabled }" v-for="menu in menus.children" :key="menu.path" @click="handleTo(menu)">
              <div class="nav-item-content-wrap">
                <img class="icon-img" v-if="menu.meta.img" :src="getImgIcon(menu.meta.img)" />
                <span class="iconfont" v-else-if="menu.meta.textIcon">{{ menu.meta.textIcon }}</span>
                <i v-else class="iconfont" :class="menu.meta.icon"></i>
                <span class="nav-title">{{ menu.meta.title }}</span>
              </div>
            </li>
          </ul>
        </li>
      </template>
      <li v-else class="nav-item one-level" :class="{ disabled: menus.meta.disabled }" @click="handleTo(menus)">
        <div class="nav-item-content-wrap">
          <img class="icon-img" v-if="menus.meta.img" :src="getImgIcon(menus.meta.img)" />
          <span class="iconfont" v-else-if="menus.meta.textIcon">{{ menus.meta.textIcon }}</span>
          <i v-else class="iconfont" :class="menus.meta.icon"></i>
          <span class="nav-title">{{ menus.meta.title }}</span>
        </div>
      </li>
    </template>
  </ul>
</template>

<script lang="ts" setup>
import { getImgIcon } from '@/utils/common';
import { reactive, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const props = defineProps({
  menuList: {
    type: Array,
    required: true,
    default: () => []
  },
  isMobile: {
    type: Boolean,
    default: false
  }
});

const emits = defineEmits(['menu-change']);

const router = useRouter();
const route = useRoute();

const state = reactive({
  activeMemu: '',
  showPath: ''
});

// 路由跳转
const handleTo = item => {
  if (item.link) {
    window.open(item.link, '_blank');
  } else {
    router.push({
      path: item.path || '/',
      query: item.meta.query || {}
    });
  }
  emits('menu-change');
};

// watch(
//   () => route.path,
//   path => {
//     state.activeMemu = path;
//   },
//   {
//     immediate: true
//   }
// );
</script>

<style lang="scss" scoped>
.nav-list-wrap {
  height: 100%;
  display: flex;
  align-items: center;
  span {
    text-wrap: nowrap;
  }
  .one-level:after,
  .two-level:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0; // 二级菜单 hover 效果 从 左边 开始扩散
    // left: 50%;
    // transform: translateX(-50%);
    height: 3px;
    width: 0%;
    border-radius: 5px;
    background-color: var(--theme-color);
    transition: width 0.5s ease-in;
  }
  .one-level:hover::after {
    width: 101%;
  }
  // 二级菜单 hover 效果 从中间开始扩散
  .two-level:after {
    left: 50%;
    transform: translateX(-50%);
  }
  .two-level:hover::after {
    width: 100%;
  }
  .nav-item {
    height: 100%;
    margin: 0 10px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.3s ease, dispay 0.3s ease;
    .nav-item-content-wrap {
      display: flex;
      align-items: center;
      .nav-title {
        font-size: 16px;
        text-shadow: var(--text-shadow);
      }
      .icon-down {
        text-shadow: var(--text-shadow);
      }
      .iconfont {
        font-size: 18px;
        margin-right: 4px;
      }
      .icon-img {
        width: 18px;
        height: 18px;
        margin-right: 4px;
      }
      &:hover {
        color: var(--theme-color);
      }
    }
    &:hover {
      .nav-list-sub-contetn {
        display: block;
      }
    }
    .nav-list-sub-contetn {
      padding: 0px 5px;
      border-radius: 5px;
      position: absolute;
      display: none;
      top: 65px;
      left: 50%;
      transform: translateX(-50%);
      background-color: #fff;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
      background-color: var(--bg-wrap-light-color);
      transition: display 0.3s ease;
      &:before {
        content: '';
        position: absolute;
        top: -10px;
        left: 50%;
        transform: translateX(-50%);
        border-width: 5px;
        border-style: solid;
        border-color: transparent transparent var(--bg-wrap-light-color) transparent;
      }
      &:after {
        content: '';
        position: absolute;
        top: -10px;
        left: 0;
        height: 10px;
        width: 100%;
        background: transparent;
      }

      .nav-item-sub {
        padding: 10px 15px;
        background-color: var(--bg-wrap-color);
        border-radius: 4px;
        overflow: hidden;
        margin: 5px 0;
        color: var(--text-color);
        &:hover {
          color: var(--theme-color);
        }
      }
    }
  }
  .one-level {
    & > .nav-item-content-wrap {
      padding: 18px 0;
    }
  }
}

// 移动端样式
.m-nav-list-wrap {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  .nav-item {
    margin: 5px 0;
    color: var(--text-color);
    padding: 5px 0;
    .nav-item-content-wrap {
      display: flex;
      align-items: center;
      .nav-title {
        font-size: 16px;
      }
      .icon-img {
        width: 16px;
        height: 16px;
        margin-right: 6px;
      }
      .iconfont {
        font-size: 16px;
        margin-right: 6px;
      }
      &:hover {
        color: var(--theme-color);
      }
    }
  }
  .nav-item-sub {
    margin: 5px 0 5px 15px;
    padding: 5px 0 5px 5px;
    color: #45a4d0;
  }
}
.disabled-wrap {
  &:first-child[disabled] {
    border-top-left-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
  }
}

.disabled {
  color: var(--text-disabled-color) !important;
  cursor: no-drop !important;
  pointer-events: none !important;
  background-color: var(--bg-disabled-color) !important;
  border-radius: var(--border-radius-1);
}
</style>
