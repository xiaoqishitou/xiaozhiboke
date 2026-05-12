<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-11-05 10:52:39
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-05 10:53:33
 * @FilePath: \BLOG\src\views\about\friends\FriendLinkTemplate.vue
-->
<template>
  <div class="wecom kbn-custom" data-tip="这里是 「友链格式」！">
    <div class="wecom-title">
      <span class="pointer" @click="$emit('comment')">欢迎互换友链，格式如下：</span>
      <img class="copy-icon pointer" style="height: 20px; margin: 0 10px; opacity: 0" :src="getImgIcon('copy.svg')" alt="复制" @click="$emit('copy')" />
    </div>
    <div class="wecom-content text">
      <div class="wecom-item">
        <span>名称：</span>
        <span>{{ store.projectConfig.title }}</span>
      </div>
      <div class="wecom-item">
        <span>简介：</span>
        <span>小得盈满！</span>
      </div>
      <div class="wecom-item">
        <span>地址：</span>
        <span>{{ store.projectConfig.blogUrl }}</span>
      </div>
      <div class="wecom-item">
        <span>LOGO/QQ：</span>
        <span>https://q1.qlogo.cn/g?b=qq&nk=2466604994&s=640</span>
        <span style="margin-left: 5px; color: #666">（qq号将同步qq头像）</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useAppStore } from '@/store/app';
import { getImgIcon } from '@/utils/common';

const store = useAppStore();

defineEmits(['copy', 'comment']);
</script>

<style lang="scss" scoped>
.wecom {
  width: 100%;
  padding: 15px;
  border-radius: var(--border-radius-2);
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
  background-color: var(--bg-content-color);

  .wecom-title {
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 20px;
    color: var(--text-color);
    display: flex;
    justify-content: space-between;
  }

  .wecom-content {
    padding: 0 40px;

    .wecom-item {
      margin: 10px 0;
      color: var(--text-color);
      font-size: 12px;
    }
  }

  &:hover {
    .copy-icon {
      opacity: 1 !important;
    }
  }
}
</style>
