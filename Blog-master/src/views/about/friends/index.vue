<!--
 * @Description: 友情链接页面
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-15 12:22:30
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-17 10:03:28
 * @FilePath: \BLOG\src\views\about\friends\index.vue
-->
<template>
  <div class="page-wrap">
    <PageTopCover :moduleTitle="'友情链接'" :textIcon="'🔗'" :coverImg="getOnlineImgUrl('106')" :isMobile="isMobi" :modulDesc="''" :isArticle="false" />

    <div class="page-container-wrap" :class="{ 'm-page-container-wrap': isMobi }">
      <div class="max-width-wrap">
        <div class="page-content-inner">
          <LinkTemplate @copy="handleCopyLinkTemp" @comment="toWriteComment" />

          <LinkDeclaration />

          <ListSection title="站长的其他站点" :friends="bozhuLinks" status="online" @click="handleTo" />

          <ListSection
            title="小伙伴 「 在线 」"
            :friends="state.friendList"
            status="online"
            :loading="state.loading"
            emptyText="暂无友链，请等待管理员审核或联系站长添加"
            @click="handleTo" />

          <ListSection
            title="小伙伴 「 离线/未添加本友联为友联 」"
            :friends="state.friendOfflineList"
            status="offline"
            :loading="state.loading"
            emptyText="暂无离线友链"
            @click="handleTo" />
        </div>
      </div>
      <CommentView ref="commentViewRef" :type="2" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { getFriendLindList } from '@/api/friend';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';
import useResize from '@/hooks/useResize';
import { useAppStore } from '@/store/app';
import { getOnlineImgUrl, getQQAvatar, copyToClipboard, CustomMessage } from '@/utils/common';

import { reactive, onMounted, ref, nextTick } from 'vue';
import LinkTemplate from './LinkTemplate.vue';
import LinkDeclaration from './LinkDeclaration.vue';
import ListSection from './ListSection.vue';

interface FriendItem {
  id?: number;
  name: string;
  profile: string;
  logo: string;
  url: string;
  isQQ?: number;
  online?: number;
  [key: string]: any;
}

interface FriendState {
  loading: boolean;
  friendList: FriendItem[];
  friendOfflineList: FriendItem[];
}

const store = useAppStore();
const { isMobi } = useResize();
useIntersectionObserver();

const commentViewRef = ref();
const linkTemp = `名称：${store.projectConfig.title}
简介：小得盈满！
地址：${store.projectConfig.blogUrl}
LOGO/QQ：https://q1.qlogo.cn/g?b=qq&nk=2466604994&s=640`;

const state = reactive<FriendState>({
  loading: false,
  friendList: [],
  friendOfflineList: []
});

const bozhuLinks: FriendItem[] = [
  {
    name: store.projectConfig.title,
    profile: '本站 （vue3、nodejs、mysql，全手搓移动端适配）',
    logo: getQQAvatar(),
    url: store.projectConfig.blogUrl
  },
  {
    name: "snows_l's 后台管理",
    profile: '划船不用浆、一生全靠浪!',
    logo: '@/assets/images/network/avatar_20240620112452.png',
    url: store.projectConfig.bsUrl
  }
];

/**
 * 获取友链列表
 */
const getFriendLindListFn = async (): Promise<void> => {
  try {
    state.loading = true;
    const res = await getFriendLindList({ isPage: false });

    if (res.code === 200) {
      const processedData = res.data.map((item: FriendItem) => ({
        ...item,
        logo: item.isQQ === 1 ? getQQAvatar(item.logo) : item.logo
      }));

      state.friendList = processedData.filter((item: FriendItem) => item.online === 1);
      state.friendOfflineList = processedData.filter((item: FriendItem) => item.online === 0);

      nextTick(() => {
      });
    }
  } catch (error) {
    console.error('获取友链列表失败:', error);
    CustomMessage({ type: 'error', message: '获取友链列表失败，请稍后重试' });
  } finally {
    state.loading = false;
  }
};
getFriendLindListFn();

/**
 * 处理友链跳转
 */
const handleTo = (item: FriendItem, status: string): void => {
  if (status === 'online') {
    window.open(item.url, '_blank');
  } else {
    CustomMessage({
      type: 'warning',
      message: `「${item.name}」的小站已异常！请联系站长。`
    });
  }
};

/**
 * 跳转到评论区域并设置默认值
 */
const toWriteComment = (): void => {
  if (!commentViewRef.value) return;

  commentViewRef.value.setDefaultValue({ value: linkTemp });
  commentViewRef.value.handleScrollToBottom();
};

/**
 * 复制友链模板
 */
const handleCopyLinkTemp = (): void => {
  copyToClipboard({
    content: linkTemp,
    success: () => {
      CustomMessage({ type: 'success', message: '复制成功' });
    },
    error: () => {
      CustomMessage({ type: 'error', message: '复制失败，请手动复制' });
    }
  });
};

onMounted(() => {
});
</script>
