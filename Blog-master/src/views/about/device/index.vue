<!--
 * @Description: 设备展示页面
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-15 12:22:30
 * @LastEditors: 冬七 snows_l@163.com
 * @LastEditTime: 2026-01-05 10:21:50
 * @FilePath: \BLOG\src\views\about\device\index.vue
 * @page-common-layout:
 *  - <div class="page-wrap">
 *    - <PageTopCover  />
 *     - <div class="page-container-wrap">
  *     - <div class="max-width-wrap">
 *        - <div class="device-container-inner">
 *          - <当前页面内容 />
 *        - </div>
 *      - </div>
 *    - </div>
 *  - </div>
-->
<template>
  <div class="page-wrap">
    <PageTopCover :moduleTitle="'我的装备'" :textIcon="'📒'" :coverImg="getOnlineImgUrl('247')" :isMobile="isMobi" :modulDesc="'这是我的所有装备！'" :isArticle="false" />
    <div class="page-container-wrap" :class="{ 'm-page-container-wrap': isMobi }">
      <div class="max-width-wrap">
        <div class="page-content-inner">
          <DeviceListSection v-if="state.deviceList.length > 0" title="在用的设备" :devices="state.deviceList" @detail="handleDetial" @comment="handleCommentDevice" />

          <DeviceListSection
            v-if="state.deviceWeekoutList.length > 0"
            title="曾使用（已淘汰）的设备"
            :devices="state.deviceWeekoutList"
            class="device-weekout-list"
            @detail="handleDetial"
            @comment="handleCommentDevice" />

          <div class="no-content" v-else>
            <Empty :text="'暂无内容，请等待站长更新~'" :loadingText="'正在拼命加载中...'" :loading="state.loading" />
          </div>
        </div>
      </div>
      <CommentView ref="commentViewRef" :type="3" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { getDeviceList } from '@/api/device';
import { useAppStore } from '@/store/app';
import { getOnlineImgUrl, resolveUrl } from '@/utils/common';

import { onUpdated, reactive, ref } from 'vue';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';
import useResize from '@/hooks/useResize';
import router from '@/router';
import DeviceListSection from './DeviceListSection.vue';

interface DeviceItem {
  id?: number;
  img: string;
  name: string;
  params: string;
  remark: string;
  url?: string;
  isWeekout: number; // 0: 已淘汰, 1: 使用中
  [key: string]: any;
}

interface DeviceState {
  loading: boolean;
  deviceList: DeviceItem[];
  deviceWeekoutList: DeviceItem[];
}

const { isMobi } = useResize();
useIntersectionObserver();

const store = useAppStore();
const commentViewRef = ref();

const state = reactive<DeviceState>({
  loading: false,
  deviceList: [],
  deviceWeekoutList: []
});

/**
 * 获取设备列表数据
 */
const getDeviceListFn = async (): Promise<void> => {
  try {
    state.loading = true;
    const res = await getDeviceList({ isPage: false });

    if (res.code === 200) {
      const processedData = res.data.map((item: DeviceItem) => ({
        ...item,
        img: getDeviceImageUrl(item.img)
      }));

      state.deviceList = processedData.filter((item: DeviceItem) => item.isWeekout === 1);
      state.deviceWeekoutList = processedData.filter((item: DeviceItem) => item.isWeekout === 0);
    }
  } catch (error) {
    console.error('获取设备列表失败:', error);
    // 这里可以添加用户提示，例如使用Toast或Message组件
  } finally {
    state.loading = false;
  }
};

/**
 * 获取设备图片完整URL
 */
const getDeviceImageUrl = (imgPath: string): string => {
  return resolveUrl(imgPath);
};

/**
 * 处理设备详情跳转
 */
const handleDetial = (url: string): void => {
  if (!url) return;

  if (url.startsWith('http')) {
    window.open(url, '_blank');
  } else {
    router.push({ path: url });
  }
};

/**
 * 处理设备评论
 */
const handleCommentDevice = (item: DeviceItem): void => {
  if (!commentViewRef.value) return;
  const text = `${item.name} - ${item.params} 评论：\n\n`;
  commentViewRef.value.setDefaultValue({ value: text });
  commentViewRef.value.handleScrollToBottom();
};

onUpdated(() => {
});

// 初始化加载数据
getDeviceListFn();
</script>

<style lang="scss" scoped>
.device-weekout-list {
  margin-top: 20px;
}

.no-content {
  height: calc(100vh - 400px);
}

.device-container-inner {
  .no-content {
    height: calc(100vh - 300px);
  }
}
</style>
