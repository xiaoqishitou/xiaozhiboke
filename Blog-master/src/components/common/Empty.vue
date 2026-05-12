<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-07-08 10:56:57
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-12-30 19:50:10
 * @FilePath: /BLOG/src/components/common/Empty.vue
-->

<!--
  * @Description: 空状态组件
  *props:
  * text: 显示的文字 默认为'暂无数据'
  * loading: 是否显示加载中 默认为false
  * loadingText: 加载中文字 默认为'加载中...'
-->
<template>
  <div class="custom-empty-wrap">
    <div class="empty-wrap-center">
      <div class="loading-wrap" v-if="loading">
        <img class="loading-img empty-img" src="@/assets/images/network/tran-loading.gif" alt="" />
        <span class="empty-text">{{ loadingText }}</span>
      </div>
      <div class="img-wrap" v-else>
        <img class="empty-img" src="@/assets/images/common/empty.svg" alt="" />
        <span v-if="true" class="empty-text">{{ text }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup name="Empty">
import { useAttrs, useSlots } from 'vue';

// 插槽
const slots = useSlots();
// 兜底属性 除去 defineProps， defineEmits定义过的所以属性以及事件 事件需要加上on前缀然后小驼峰
const attrs = useAttrs();

const props = defineProps({
  text: {
    type: String,
    default: '暂无数据'
  },
  loading: {
    type: Boolean,
    default: false
  },
  loadingText: {
    type: String,
    default: '加载中...'
  }
});
</script>

<style lang="scss" scoped>
.custom-empty-wrap {
  width: 100%;
  height: 100%;
  .empty-wrap-center {
    padding: 20px 0;
    border-radius: var(--border-radius-2);
    background-color: var(--bg-mask-color);
    height: 100%;
    width: 100%;
    .img-wrap,
    .loading-wrap {
      height: 100%;
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      .empty-img {
        max-width: 160px;
        max-height: 160px;
        width: 100%;
        height: calc(100% - 20px);
      }
    }
    .empty-text {
      height: 36px;
      margin-top: 20px;
      color: var(--empty-text-color);
    }
  }
}
</style>
