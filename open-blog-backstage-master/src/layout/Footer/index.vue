<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2023-12-04 12:27:54
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2024-12-26 17:26:59
 * @FilePath: \Backstage\WebsiteUI\src\layout\Footer\index.vue
-->
<template>
  <div class="footer-warp">
    <span>{{ appPCFooter() }}</span>
    <span style="margin-left: 20px; cursor: pointer" class="pointer baian" @click="toBeianAddress">备案号: {{ getBeianText() }}</span>
  </div>
</template>

<script lang="ts" setup>
import { appPCFooter, getBeianText, toBeianAddress } from '@/utils/common';
</script>

<style lang="scss" scoped>
.footer-warp {
  width: 100%;
  height: 100%;
  padding: 5px 20px;
  background-color: var(--contentBgc);
  display: flex;
  justify-content: center;
  align-items: center;
  span {
    text-align: center;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
  }
  .baian:hover {
    color: var(--el-color-primary);
  }
}
</style>
