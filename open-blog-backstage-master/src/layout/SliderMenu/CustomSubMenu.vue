<!--
 * @Description: ------------ 菜单递归组件 -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2023-12-04 14:42:17
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-11-11 10:55:30
 * @FilePath: /backstage/WebsiteUI/src/layout/SliderMenu/CustomSubMenu.vue
-->
<template>
  <el-sub-menu v-if="item.children && item.children.length" :index="item.path">
    <template #title>
      <i class="iconfont menu-icon" :class="item.meta.icon || 'icon-caidan'"></i>
      <div v-if="!item.meta.isTopMenu || (item.meta.isTopMenu && !collapse)" class="sub-menu-title">{{ item.meta.title }}</div>
    </template>
    <template v-for="single in item.children">
      <CustomSubMenu :item="single"></CustomSubMenu>
    </template>
  </el-sub-menu>
  <!-- 一 -->
  <el-menu-item v-else :index="item.path" @click="handleJump(item)">
    <i class="iconfont menu-icon" :class="item.meta.icon || 'icon-caidan'"></i>
    <span>{{ item.meta.title }}</span>
  </el-menu-item>
</template>

<script lang="ts" setup name="CustomSubMenu">
import { usePGCStore } from '@/store/projectGloabalConfig';
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { getLightColor } from '@/utils/theme';

const router = useRouter();
const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  collapse: {
    typer: Boolean,
    default: false
  }
});

let themeColor = ref(usePGCStore().themeColor);
let menuBgColor = ref(usePGCStore().menuBgColor);
let hoverHgColor = ref(getLightColor(menuBgColor.value, 0.2));

interface RouteInterface {
  path: string;
  name: string;
  children?: object[];
  [key: string]: any;
}

// 跳转
const handleJump = (item: RouteInterface) => {
  router.push(item.path);
};

watch(
  () => usePGCStore().menuBgColor,
  n => {
    menuBgColor.value = n;
    hoverHgColor.value = getLightColor(n, 0.2);
  }
);

watch(
  () => usePGCStore().themeColor,
  n => {
    themeColor.value = n;
  }
);
</script>

<style lang="scss" scoped>
.menu-icon {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  margin-right: 10px;
}
:deep(.sub-menu-title) {
  color: #fff;
}
:deep(.sub-menu-title) + .el-sub-menu__icon-arrow {
  color: #fff;
}
.el-menu {
  .el-menu-item {
    color: #fff;
    border-bottom: 1px solid v-bind(hoverHgColor);
    background-color: v-bind(menuBgColor);
  }

  .el-menu-item:hover {
    background-color: v-bind(hoverHgColor);
  }
  .el-sub-menu {
    background-color: v-bind(menuBgColor);
    :deep(.el-sub-menu__title) {
      border-bottom: 1px solid v-bind(hoverHgColor);
    }
  }
}
li.is-active {
  color: v-bind(themeColor) !important;
}
.is-active > .el-sub-menu__title {
  .sub-menu-title,
  .iconfont {
    color: v-bind(themeColor) !important;
  }
}
</style>

<style lang="scss">
.el-sub-menu__title {
  border-bottom: 1px solid v-bind(hoverHgColor);
}
.el-sub-menu__title:hover {
  background: v-bind(hoverHgColor) !important;
}
</style>
