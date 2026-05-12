<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-15 12:22:30
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-12-02 11:02:57
 * @FilePath: \BLOG\src\views\about\zone\index.vue
-->
<template>
  <div class="page-wrap">
    <PageTopCover
      :moduleTitle="'碎碎念'"
      :textIcon="'📒'"
      :coverImg="getOnlineImgUrl('117')"
      :isMobile="isMobi"
      :modulDesc="'欢迎👏来到我的博客，这里是关于我的碎碎念！'"
      :isArticle="false"></PageTopCover>
    <div class="page-container-wrap" :class="{ 'm-page-container-wrap': isMobi }">
      <div class="max-width-wrap">
        <div class="page-content-inner">
          <div class="zone-list" v-if="state.zoneList.length > 0">
            <div
              class="zone-item-wrap intersection-observer"
              :style="{ marginBottom: index === state.zoneList.length - 1 && state.page.total > state.page.size ? '0px' : '20px' }"
              v-for="(item, index) in state.zoneList"
              :key="item.id || index">
              <div class="zone-item-bg"></div>
              <div class="zone-item">
                <div class="zone-item-inner">
                  <div class="time-loacl-wrap">
                    <img class="avatar" :src="getQQAvatar('2466604994')" alt="用户头像" />
                    <div class="time-loacl-wrap-inner">
                      <div class="item-time">
                        <div class="item time">
                          <IconCalendar :size="14" class="icon-img"></IconCalendar>
                          {{ isMobi ? moment(item.createTime).format('YYYY-MM-DD') : item.createTime }}
                        </div>
                        <div class="item local">
                          <img class="icon-img" :src="getImgIcon('icon-dingwei.svg')" alt="定位图标" />
                          {{ item.city }}
                        </div>
                      </div>
                      <div class="item local" v-if="!isMobi" style="display: flex; align-items: center">
                        <IconLable type="os" :value="item.os" showValue style="margin-right: 20px"></IconLable>
                        <IconLable type="browser" :value="item.browser" showValue></IconLable>
                      </div>
                    </div>
                  </div>
                  <div class="content-wrap-line">
                    <div class="zone-item-content">
                      <div class="content-item" v-for="(content, contentIndex) in item.contentList" :key="contentIndex">
                        <span class="text">{{ content }}</span>
                      </div>
                    </div>
                    <div
                      class="zone-item-img-wrap"
                      :class="{
                        'zone-item-img-wrap-3': (item.images.length + item.mp4s.length > 4 || item.images.length + item.mp4s.length === 3) && !isMobi,
                        'zone-item-img-wrap-1-m': item.images.length + item.mp4s.length === 1 && isMobi
                      }">
                      <template v-for="(img, imgIndex) in item.images" :key="imgIndex">
                        <LImg class="img" border :src="img" :index="imgIndex" :preview="item.images" alt="图片" />
                      </template>
                      <template v-for="(mp4, mp4Index) in item.mp4s" :key="`mp4-${mp4Index}`">
                        <video class="img" :src="mp4" controls></video>
                      </template>
                    </div>
                    <template v-if="item.mp3s && item.mp3s.length > 0">
                      <div class="mp3-wrap" style="margin-top: 15px" v-for="(mp3, mp3Index) in item.mp3s" :key="`mp3-${mp3Index}`">
                        <audio class="mp3" :src="mp3" controls></audio>
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="no-content" v-else>
            <Empty :text="'暂无内容，请等待站长更新~'" :loadingText="'正在拼命加载中...'" :loading="state.loading" />
          </div>
          <LoadingMore
            v-if="store.projectConfig.pageType === 'more'"
            :loading="state.loading"
            btnText="更早的碎碎念..."
            :hasMore="state.isMore"
            :length="state.zoneList.length"
            @loadMore="handleLoadMore"></LoadingMore>
          <CustomPage v-else :page="state.page" @change="handlePageChange" :loading="state.loading" scorllTop="page-content-inner"></CustomPage>
        </div>
      </div>
      <CommentView style="padding: 30px 0 20px 0" ref="commentViewRef" :type="4"></CommentView>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onUpdated, reactive } from 'vue';
import { getZoneList } from '@/api/zone';
import { useAppStore } from '@/store/app';
import { getImgIcon, getOnlineImgUrl, getQQAvatar, resolveUrl } from '@/utils/common';

import useIntersectionObserver from '@/hooks/useIntersectionObserver';
import useResize from '@/hooks/useResize';
import moment from 'moment';

interface ZoneItem {
  id?: string;
  createTime: string;
  city: string;
  os: string;
  browser: string;
  imgs?: string;
  text: string;
  images: string[];
  mp3s: string[];
  mp4s: string[];
  contentList: string[];
  showMore?: boolean;
}

interface PageInfo {
  page: number;
  size: number;
  total: number;
}

interface State {
  isMore: boolean;
  loading: boolean;
  zoneList: ZoneItem[];
  sourceList: ZoneItem[];
  page: PageInfo;
}

const { isMobi } = useResize();
useIntersectionObserver();
const store = useAppStore();

const state = reactive<State>({
  isMore: true,
  loading: false,
  zoneList: [],
  sourceList: [],
  page: { page: 1, size: 6, total: 0 }
});


const processMediaUrls = (item: ZoneItem): void => {
  if (!item.imgs) return;

  item.images = item.imgs
    .split(',')
    .map(img => resolveUrl(img))
    .filter(img => /\.(jpg|png|jpeg|gif|webp)$/i.test(img));

  item.mp3s = item.imgs
    .split(',')
    .map(mp3 => resolveUrl(mp3))
    .filter(mp3 => mp3.endsWith('.mp3'));

  item.mp4s = item.imgs
    .split(',')
    .map(mp4 => resolveUrl(mp4))
    .filter(mp4 => mp4.endsWith('.mp4'));
};

const getZoneListFn = async (scorllTopCallback?: () => void): Promise<void> => {
  try {
    state.loading = true;
    const res = await getZoneList(state.page);
    if (res.code === 200) {
      res.data.forEach((item: ZoneItem) => {
        item.showMore = false;
        item.images = [];
        item.mp3s = [];
        item.mp4s = [];
        processMediaUrls(item);
        item.contentList = item.text.split('\n');
      });

      if (store.projectConfig.pageType === 'more') {
        state.zoneList = [...state.zoneList, ...res.data];
      } else {
        state.zoneList = res.data;
      }

      state.page.total = res.total;
      state.isMore = state.zoneList.length < res.total;

      scorllTopCallback?.();
    }
    state.loading = false;
  } catch (error) {
    console.error('获取碎碎念列表失败:', error);
    state.isMore = false;
  } finally {
    state.loading = false;
  }
};

// 加载更多
const handleLoadMore = (): void => {
  state.loading = true;
  state.page.page++;
  getZoneListFn();
};

// 分页改变
const handlePageChange = (page: number, size: number, scorllTopCallback?: () => void): void => {
  state.page.page = page;
  state.page.size = size;
  getZoneListFn(scorllTopCallback);
};

// 初始化加载
getZoneListFn();

onUpdated(() => {
});
</script>

<style lang="scss" scoped>
.zone-list {
  .zone-item-wrap {
    margin: 30px 0px;
    &:first-child {
      margin-top: 0px;
    }
    &:last-child {
      margin-bottom: 0px;
    }
    position: relative;
    .zone-item-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: var(--theme-light-color-5);
      z-index: -1;
      transform: rotate(-1deg);
    }
    .zone-item {
      background-color: var(--msg-bg-color);
      padding: 20px;
      box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
      .zone-item-inner {
        padding: 20px;
        border: 1px dashed var(--border-color);
        transition: height 0.3s ease-in-out;
      }
    }
    .time-loacl-wrap {
      font-size: 14px;
      display: flex;
      color: var(--text-color);
      .avatar {
        width: 50px;
        height: 50px;
        border-radius: 5px;
        margin-right: 20px;
        border: 1px solid var(--avatar-border-color);
      }
      .time-loacl-wrap-inner {
        display: flex;
        .item-time {
          display: flex;
          align-items: center;
        }
        .item {
          display: flex;
          align-items: center;
          margin-right: 20px;
          .iconfont {
            margin-right: 10px;
          }
        }
      }
    }
    .content-wrap-line {
      .zone-item-content {
        background-image: url('@/assets/images/bg/wordline.webp');
        background-repeat: repeat;
        background-size: 40px 40px;
        line-height: 40px;
      }
      .zone-item-img-wrap {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        .img {
          height: 220px;
          width: 48%;
          object-fit: cover;
          display: inline-block;
          margin: 5px;
          border-radius: var(--border-radius-1);
        }
        .show-more {
          margin-top: 15px;
          width: 100%;
          height: 40px;
          display: flex;
          justify-content: center;
          align-items: center;
          .show-more-btn {
            width: 60%;
            height: 30px;
            line-height: 30px;
            border-radius: 5px;
            text-align: center;
            border: 1px solid var(--theme-light-color-3);
            padding: 0 20px;
            background-color: var(--msg-bg-color);
            transition: all 0.5s ease-in-out;
            color: var(--theme-light-color-3);
            &:hover {
              background-color: var(--theme-color);
              color: #fff;
              border-color: var(--theme-color);
            }
          }
        }
      }
      .zone-item-img-wrap-3 {
        justify-content: flex-start !important;
        .img {
          margin: 10px 10px;
          width: 258px;
          height: 180px;
          object-fit: cover;
          display: inline-block;
        }
      }
      .zone-item-img-wrap-1 {
        .img {
          width: 100%;
          height: 400px;
          object-fit: cover;
          display: inline-block;
        }
      }
      .zone-item-img-wrap-1-m {
        .img {
          width: 100% !important;
          height: 34vw !important;
        }
      }
      .mp3-wrap {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
      }
      .zone-item-content {
        margin-top: 20px;
        margin-bottom: 10px;
        min-height: 80px;
        .content-item {
          font-size: 14px;
          color: var(--text-color);
          text-indent: 26px;
          min-height: 40px;
        }
      }
    }
  }
}
.no-content {
  height: calc(100vh - 450px);
}

.m-page-container-wrap {
  .max-width-wrap {
    width: var(--content-max-width-m) !important;
  }
  .zone-list {
    .zone-item-wrap {
      margin: 20px 0px !important;
    }
    .zone-item {
      padding: 10px !important;
      .zone-item-inner {
        padding: 10px !important;
        .zone-item-img-wrap {
          .img {
            width: 44% !important;
            height: 24vw !important;
          }
        }
        .avatar {
          width: 36px;
          height: 36px;
          margin-right: 10px;
        }
        .time-loacl-wrap {
          .time-loacl-wrap-inner {
            display: flex;
            align-items: center;
            .item-time {
              display: flex;
              justify-content: space-between;
              .local {
                margin-right: 0;
              }
            }
          }
        }
      }
    }
  }
  .no-content {
    height: calc(100vh - 330px);
  }
}

.icon-img {
  width: 20px;
  height: 22px;
  margin: 0 10px 0 0;
}
.iconfont {
  color: var(--theme-color);
  font-size: 20px;
}
</style>
