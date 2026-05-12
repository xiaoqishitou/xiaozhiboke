<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-05 16:01:58
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-01-28 10:40:23
 * @FilePath: \BLOG\src\Layout\index.vue
-->
<template>
  <div class="layout-wrap" @click="handleUserInteraction" :style="[bgImg.isImg ? { backgroundImage: `url(${bgImg.value})` } : { background: bgImg.value + '' }]">
    <!-- 移动端 进度条 -->
    <div class="m-progress-wrap" v-show="isMobi">
      <div class="progress" :style="{ width: `${currentScorllProgress}%` }"></div>
    </div>
    <!-- pc 进度条 -->
    <div class="progress-wrap" ref="progressRef" style="height: calc(100vh - 220px)" v-show="!isMobi && route.path != '/start' && route.path != '/preview'">
      <div class="progress" :style="{ height: `calc(${currentScorllProgress}%)` }"></div>
      <div
        ref="progressImgRef"
        :style="{ opacity: currentScorllProgress != 0 ? 1 : 0 }"
        class="progress-icon pointer kbn-custom"
        data-tip="点我回到顶部，拖动可以滚动内容"
        @click="handleTop"
        alt="">
        <span class="progress-text">{{ parseInt(currentScorllProgress) }}%</span>
        <span class="top" style="font-size: 16px;color: #993B32;">🔝</span>
      </div>
    </div>
    <!-- 移动端 菜单 -->
    <div class="mobile-menu-wrap" :class="{ mMenuShow: state.mMenuShow }">
      <div class="mobile-menu">
        <div class="scorll-wrap">
          <div class="avatar-wrap">
            <img class="avatar pointer" @click="handleTo('/about/me')" :src="state.avatar" alt="" srcset="" />
          </div>
          <Menu :menuList="state.menuList" :isMobile="true" @menu-change="state.mMenuShow = false" />
        </div>
      </div>
    </div>

    <!-- layout-wrap -->
    <div class="layout-content-wrap" id="layout" :class="{ mainRight: state.mMenuShow, smooth: state.disabledSnooth }" ref="layoutRef">
      <!-- 移动端 header -->
      <header
        class="mobile-header-wrap header-wrap"
        :class="{ rightHeader: state.mMenuShow, flutter: state.isFlutter, 'header-hide': !state.isFlutter && !state.scorllIsTop }"
        v-if="isMobi"
        v-show="route.path != '/start' && route.path != '/preview'">
        <div class="icon-wrap">
          <img style="width: 30px; height: 30px" v-if="state.mMenuShow" :src="getImgIcon('icon-close.svg')" @click="handleMMenuShow" />
          <img style="width: 30px; height: 30px" v-else :src="getImgIcon('icon-menu.svg')" @click="handleMMenuShow" />
        </div>
        <div class="app-title pointer" @click="handleTo('/')">
          <span class="title-text">小汁</span>
          <span class="title-sub-text" style="margin: 0 10px 0 5px">の</span>
          <span class="title-sub-text">Blog</span>
        </div>
      </header>

      <!-- pc header -->
      <header v-else class="header-wrap" :class="state.isFlutter ? 'flutter' : !state.scorllIsTop ? 'header-hide' : ''" v-show="route.path != '/start' && route.path != '/preview'">
        <a class="app-title pointer" @click="handleTo('/')">
          <span class="title-text">小汁</span>
          <span class="title-sub-text" style="margin: 0 10px 0 5px">の</span>
          <span class="title-sub-text">Blog</span>
        </a>
        <div class="right-nav-info">
          <div class="menu-wrap" :class="{ menuShow: state.isMenuShow }">
            <Menu class="menu" :menuList="state.menuList" />
          </div>
          <div class="pointer secrh-wrap">
            <i class="iconfont icon-sousuo1" @click="handleSearch(false)"></i>
          </div>
        </div>
      </header>

      <!-- main -->
      <main @click="handleClickMain" style="min-height: 100vh" class="user-select-none" id="main">
        <router-view></router-view>
      </main>
      <Footer v-show="route.path != '/start' && !route.path.startsWith('/preview')"></Footer>
    </div>

    <!-- 置顶 / 音乐 / 设置 -->
    <div class="top-set user-select-none">
      <div
        v-show="route.path != '/start' && isMobi"
        class="top pointer kbn-custom"
        data-tip=" 置顶 "
        style="padding: 5px 0"
        :class="{ topShow: state.scrollTop > 200 }"
        @click="handleTop">
        <i class="iconfont icon-yooxi"></i>
      </div>
      <div class="set pointer kbn-custom" data-tip="快捷键 提示" v-if="!isMobi">
        <el-popover popper-class="key-code-tip-pop" :effect="state.isDark" width="300" placement="right" :offset="18" title="" trigger="hover">
          <template #reference>
            <img width="25px" height="25px" :src="getImgIcon('icon-tip.svg')" />
          </template>
          <div class="key-code-tip-wrap user-select-none">
            <div class="title" style="margin-bottom: 10px; font-size: 16px">
              快捷键
              <span style="font-size: 12px; color: #999; margin-left: 5px; color: #999">Mac/Win键位关系 Cmd - Win Opt - Alt</span>
            </div>
            <div class="tip-item" style="display: flex; justify-content: space-between" v-for="(item, index) in visitList" :key="index">
              <div class="key-group">{{ item.key }}</div>
              <div class="tip-content">{{ item.tip }}</div>
            </div>
          </div>
        </el-popover>
      </div>

      <div v-show="route.path != '/start'" class="set pointer kbn-custom" data-tip=" 搜索 " @click="handleSearch(false)" v-if="isMobi">
        <img width="25px" height="25px" :src="getImgIcon('icon-search.svg')" />
      </div>
      <div class="set pointer kbn-custom" data-tip=" 音乐播放器 " style="display: flex; align-items: center; justify-content: center" @click="handleShowMusicPlayer">
        <img v-if="state.isMusicPlaying" width="25px" height="25px" style="border-radius: 50%" :src="getOnlineImgUrl('playing', '/imgs/common', 'gif')" alt="" />
        <img v-else width="25px" height="25px" :src="getImgIcon('icon-music.svg')" />
      </div>
      <div class="set pointer kbn-custom" data-tip=" 设置 " @click="handleSetShow">
        <img width="25px" height="25px" :src="getImgIcon('icon-set.svg')" />
      </div>
    </div>

    <!-- 设置 弹窗 -->
    <div class="set-wrap user-select-none" :class="{ setShow: state.isSetShow }">
      <div class="theme-wrap">
        <div class="theme-item set-item pointer kbn-custom" data-tip="白天模式" @click="handleToggerTheme(false)">
          <img width="30px" height="30px" src="@/assets/images/icon/light.png" fit="fill" />
        </div>
        <div class="theme-item set-item pointer kbn-custom" data-tip="夜间模式" @click="handleToggerTheme(true)">
          <img width="30px" height="30px" src="@/assets/images/icon/night.png" fit="fill" />
        </div>
      </div>
      <div class="bg-img-wrap">
        <div class="bg-img-item set-item pointer kbn-custom" data-tip="切换光标滑动效果" @click="handleToggleCursor">
          <img width="30px" height="30px" src="@/assets/images/icon/icon-cursor.svg" fit="fill" />
        </div>
        <div class="bg-img-item set-item pointer kbn-custom" data-tip="切换背景特效" @click="handleToggleBgEffect">
          <img width="30px" height="30px" src="@/assets/images/icon/icon-bgeffect.svg" fit="fill" />
        </div>
        <div class="bg-img-item set-item pointer kbn-custom" data-tip="切换背景" @click="handleToggleBgImg">
          <img width="30px" height="30px" src="@/assets/images/icon/icon-diandian.png" fit="fill" />
        </div>

        <div class="bg-img-item set-item pointer b kbn-custom" data-tip="切换主色">
          <input :value="currentPrimaryColor" style="height: 20px; width: 30px" type="color" name="color" id="color" @change="handleToggleColor" />
        </div>
      </div>
      <div class="font-wrap">
        <div class="font-item set-item pointer kbn-custom" data-tip="切换全屏" @click="handleFullScreen">
          <img width="30px" v-if="isFullscreen" height="30px" src="@/assets/images/icon/icon-unfullscreen.svg" fit="fill" />
          <img width="30px" v-else height="30px" src="@/assets/images/icon/icon-fullscreen.svg" fit="fill" />
        </div>
        <div class="font-item set-item pointer a kbn-custom" data-tip="切换字体" @click="handleToggleFont">
          <img width="25px" height="25px" src="@/assets/images/icon/icon-fontToggle.svg" fit="fill" />
        </div>
      </div>
    </div>

    <!-- 音乐播放器 -->
    <div class="music-player-wrap user-select-none" :class="{ playerShow: state.isMusicPlayerShow }">
      <MusicPlayer
        ref="musicPlayerRef"
        :currentMusicId="state.currentMusicId * 1"
        :isMobi="isMobi"
        @music-status="handleMusicStatus"
        @playMusic="
          isPlaying => {
            state.isMusicPlayerShow = isPlaying;
            state.isMusicPlaying = isPlaying;
            if (state.isSetShow && isPlaying) state.isSetShow = false;
          }
        "
        @fullscreen="handleFullScreen"></MusicPlayer>
    </div>
  </div>

  <!-- 飘 🌸蒙版 -->
  <div class="snow mask" v-show="state.isSnowShow" id="snow"></div>

  <!-- 水印 -->
  <div class="watermark mask"></div>
</template>

<script lang="ts" setup>
import moment from 'moment';
import { addBlogVisit } from '@/api/common';
import { sakura } from '@/assets/images/icon/sakura';
import $bus from '@/bus/index';
import Footer from '@/components/Footer/index.vue';
import MusicPlayer from '@/components/musicPlayer/index.vue';
import useResize from '@/hooks/useResize';
import { routes } from '@/router';
import { useAppStore } from '@/store/app';
import { removeEffect } from '@/utils/bgEffect';
import { CustomMessage, getImgIcon, getOnlineImgUrl, getQQAvatar } from '@/utils/common';
import { getDark } from '@/utils/theme';
import Watermark from '@/utils/watermark';
import { ElPopover } from 'element-plus';
import { Snow } from 'jparticles'; // 引入粒子效果库 引入雪花效果库
import { nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Menu from './Menu.vue';
import { useLayout } from './useLayout';

const store = useAppStore();
const { isMobi } = useResize();
const route = useRoute();
const router = useRouter();
const layoutRef = ref(null);
const progressImgRef = ref(null);
const progressRef = ref(null);
const currentScorllProgress = ref(0);
const musicPlayerRef = ref(null);
let avatarWidth = ref('60px');
const visitList = [
  { key: 'Cmd + Opt / Win + Alt', tip: '播放/暂停音乐' },
  { key: 'Ctrl + Shift + ⬅️', tip: '上一首' },
  { key: 'Ctrl + Shift + ➡️', tip: '下一首' },
  { key: 'Ctrl + Shift + ⬆️', tip: '音量➕' },
  { key: 'Ctrl + Shift + ⬇️', tip: '音量➖' },
  { key: 'Ctrl + Shift + delete', tip: '静音/取消静音' },
  { key: 'Ctrl + Shift + Q', tip: '搜索' },
  { key: 'Ctrl + Shift + P', tip: '全屏/退出全屏' },
  { key: 'Ctrl + Shift + L', tip: 'to 音乐列表' },
  { key: 'Ctrl + Shift + B', tip: 'to 后台管理' }
];

const state = reactive({
  isFlutter: true,
  scorllIsTop: false,
  scrollTop: 0,
  activeMemu: route.path,
  isMenuShow: false,
  mMenuShow: false,
  isSetShow: false,
  isSnowShow: true,
  disabledSnooth: true,
  isMusicPlayerShow: false,
  playerTop: store.playerTop,
  isMusicPlaying: false,
  isShowSearch: false,
  isDark: getDark(),
  currentMusicId: localStorage.getItem('currentMusicId') || 0,
  avatar: getQQAvatar(),
  menuList: routes.filter(item => !item.isHidden).map(item => (item.children ? { ...item, children: item.children.filter(child => !child.isHidden) } : item)),
  isDragging: false,
  isDraggingTimer: -1,
  startY: 0
});

// 路由跳转
const handleTo = (path: string) => {
  if (path == 'avatar') {
    router.push('/');
  } else {
    router.push(path);
  }
  if (state.mMenuShow) state.mMenuShow = false;
};

// 点击主体内容
const handleClickMain = () => {
  if (state.mMenuShow) state.mMenuShow = false;
  // if (state.isSetShow) state.isSetShow = false;
};

// 移动端 菜单显示切换
const handleMMenuShow = (falg: boolean) => {
  state.mMenuShow = !state.mMenuShow;
};

// 置顶
const handleTop = () => {
  if (state.isDragging) return;
  (layoutRef.value as any).scrollTop = 0;
};

// 显示/隐藏 音乐播放器
const handleShowMusicPlayer = () => {
  state.isMusicPlayerShow = !state.isMusicPlayerShow;
  if (state.isSetShow && state.isMusicPlayerShow) state.isSetShow = false;
};

// 音乐播放状态更新
const handleMusicStatus = (n: boolean) => {
  state.isMusicPlaying = n;
};

// 显示/隐藏 设置
const handleSetShow = () => {
  state.isSetShow = !state.isSetShow;
  if (state.isMusicPlayerShow) state.isMusicPlayerShow = false;
};

// 显示/隐藏 搜索
const handleSearch = () => {
  router.push('/search');
};

const {
  handleToggleBgEffect,
  handleToggleBgImg,
  bgImg,
  handleToggleFont,
  handleToggleColor,
  currentPrimaryColor,
  handleToggerTheme,
  handleToggleCursor,
  isFullscreen,
  handleFullScreen
} = useLayout();

const handleClickSrearchModal = () => {
  state.isShowSearch = false;
};

// 统计访问量，统一ip只会新增一次访问量
addBlogVisit().then((res: any) => {
  if (res.code == 200) {
    CustomMessage({
      msg: '欢迎来自「 ' + res.data.city + ' 」的小伙伴！',
      customClass: 'welcome-toast',
      type: 'info',
      icon: 'null'
    });
    const currentDate = moment().format('YYYYMMDD');
    store.SET_LOCAL_VISIT_DATE(currentDate);
  }
});

// 监页面是否滚动
watch(
  () => state.scrollTop,
  () => {
    if (state.isSetShow) state.isSetShow = false;
    if (state.isMusicPlayerShow && !store.playerTop) state.isMusicPlayerShow = false;
  }
);

// 用户交互 用于播放音乐
const handleUserInteraction = () => {
  if (!(musicPlayerRef.value as any).isUserInteraction) {
    (musicPlayerRef.value as any).isUserInteraction = true;
  }
};

// 监听滚动条
let status = true;
let currentY = 0;
const scorllCallback = () => {
  currentScorllProgress.value = ((layoutRef.value as any).scrollTop / ((layoutRef.value as any).scrollHeight - (layoutRef.value as any).clientHeight)) * 100 || 0;
  if (currentScorllProgress.value <= 0) currentScorllProgress.value = 0;
  if (currentScorllProgress.value > 99.5) currentScorllProgress.value = 100;
  state.scrollTop = (layoutRef.value as any).scrollTop;
  if (state.mMenuShow) state.mMenuShow = false;
  if ((layoutRef.value as any).scrollTop > 40) {
    state.isFlutter = false;
  } else {
    state.isFlutter = true;
  }

  currentY = (layoutRef.value as any).scrollTop;
  if (status) {
    state.startY = (layoutRef.value as any).scrollTop;
    status = false;
    setTimeout(() => {
      if (currentY - state.startY > 40) {
        contentScollCallback('bottom');
      } else if (currentY - state.startY < 0) {
        contentScollCallback('top');
      }
      status = true;
    }, 100);
  }

  if ((layoutRef.value as any).scrollTop <= 5) {
    contentScollCallback('top');
  }
};

// 拖动自定义滚动条
const handleProgressDrag = () => {
  const progress = progressRef.value as any;
  const progressIcon = progressImgRef.value as any;
  const h = progress.clientHeight; // 滚动条的高度
  progressIcon.onmousedown = function (e: any) {
    e.preventDefault(); // 阻止默认行为
    e.stopPropagation(); // 阻止事件冒泡
    document.onmousemove = (moveE: any) => {
      state.isDragging = true; // 设置标志位
      state.disabledSnooth = false; // 取消平滑滚动
      let moveLen = (moveE.clientY / h) * 100;
      if (moveE.clientY < 0) {
        moveE = 0;
      } else if (moveLen > 100) {
        moveLen = 100;
      }
      currentScorllProgress.value = moveLen;
      if (currentScorllProgress.value <= 0) currentScorllProgress.value = 0;
      if (currentScorllProgress.value > 99.5) currentScorllProgress.value = 100;
      (layoutRef.value as any).scrollTop = (moveE.clientY * ((layoutRef.value as any).scrollHeight - (layoutRef.value as any).clientHeight)) / h;
    };
    document.onmouseup = function (evt) {
      state.disabledSnooth = true;
      evt.stopPropagation();
      evt.preventDefault();
      document.onmousemove = null;
      document.onmouseup = null;
      progressIcon.releaseCapture && progressIcon.releaseCapture();
      state.isDraggingTimer = setTimeout(() => {
        state.isDragging = false;
      }, 10);
    };
    progressIcon.setCapture && progressIcon.setCapture();
  };
};

// 不展示樱花背景的路由
let isUnShowSnowRoute = ['/play/mp4/playing', '/article/detail', '/preview'];
watch(
  () => route.path,
  n => {
    isUnShowSnowRoute.includes(n) ? (state.isSnowShow = false) : (state.isSnowShow = true);
  },
  { immediate: true }
);

// 监听localStorage变化 的回调
const localStorageChangeCallback = (e: StorageEvent) => {
  // 监听需要的键名：主题同步到 store
  if (e.key === 'isDark') {
    store.SET_DARK(e.newValue as any);
  }
  // 点击首页 回到首页
  if (e.key === 'toHome') {
    router.push('/');
  }
};

const contentScollCallback = (type: string) => {
  if (type == 'top') {
    state.scorllIsTop = true;
  } else {
    state.scorllIsTop = false;
  }
};

onMounted(() => {
  (layoutRef.value as any).addEventListener('scroll', scorllCallback);
  setTimeout(() => {
    state.isMenuShow = true;
  }, 200);
  // 监听播放音乐 更新当前播放音乐id
  $bus.on('playMusic', ({ id }) => {
    state.currentMusicId = id;
    if (!state.isMusicPlayerShow) {
      state.isMusicPlayerShow = true;
    }
  });
  //监听localStorage变化
  window.addEventListener('storageEvent', localStorageChangeCallback);

  nextTick(() => {
    handleProgressDrag();
  });

  // 水印
  let watermark = useAppStore().projectConfig.watermark;
  Watermark.set(watermark, {
    width: 300,
    height: 200,
    rotate: -15
  });
});

onUnmounted(() => {
  (layoutRef.value as any) && (layoutRef.value as any).removeEventListener('scroll', scorllCallback);
  if (state.isDraggingTimer !== -1) {
    clearTimeout(state.isDraggingTimer);
    state.isDraggingTimer = -1;
  }

  // 移除localStorage变化
  window.removeEventListener('storageEvent', localStorageChangeCallback);
});

// 监听路径参数变化 回到顶部
watch(
  () => route.query,
  n => {
    (layoutRef.value as any).scrollTop = 0;
  }
);

watch(
  () => store.playerTop,
  n => {
    state.playerTop = n;
  },
  { immediate: true, deep: true }
);

const handleIsShowSnow = () => {
  nextTick(() => {
    if (!isMobi.value && store.projectConfig.showSnow == 'true') {
      new Snow('#snow', {
          num: isMobi ? 1 : 1,
          maxR: 12,
          minR: 3,
          maxSpeed: 0.4,
          minSpeed: 0.1,
          swing: true,
          swingProbability: 0.1,
          spin: true,
          shape: [sakura()]
        });
    } else {
      removeEffect();
    }
  })
}

watch(
  () => store.projectConfig,
  (n) => {
    handleIsShowSnow();
  },
  { immediate: true, deep: true }
);
watch(
  () => isMobi.value,
  n => {
    handleIsShowSnow();
  },
  { immediate: true, deep: true }
);
</script>

<style lang="scss" scoped>
.layout-wrap {
  height: 100vh;
  overflow: hidden;
  position: relative;
  transition: all 0.5s ease-in-out;
  .m-progress-wrap {
    position: fixed;
    top: 0px;
    left: 0;
    width: 100%;
    height: 2px;
    z-index: 9999;
    .progress {
      background: linear-gradient(-90deg, #f03e07, #c15594, #23a6d5, #23d5ab);
      background-size: 100%;
      height: 100%;
    }
  }
  .progress-wrap {
    position: fixed;
    top: 0px;
    right: 6px;
    width: 50px;
    height: 100vh;
    z-index: 998;
    pointer-events: none;
    .progress {
      background-image: url('data:image/jpeg;base64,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');
      width: 100%;
      background-size: 100% 115%;
    }
    .progress-icon {
      width: 50px;
      height: 50px;
      pointer-events: all;
      background-image: url('data:image/jpeg;base64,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');
      background-size: 100% 870%;
      background-position: 100% 100%;
      transition: opacity 1s ease;
      display: flex;
      justify-content: center;
      &:hover {
        .progress-text {
          display: none;
        }
        .top {
          display: inline-block;
        }
      }
      .progress-text,
      .top {
        background-color: #ffffffd6;
        transform: scale(0.9);
        margin-top: 4px;
        text-align: center;
        line-height: 14px;
        color: #7d4842;
        text-shadow: var(--text-shadow);
        font-size: 12px;
        height: 14px;
        border-radius: var(--border-radius-1);
        transition: all 0.5s ease;
      }
      .progress-text {
        display: inline-block;
      }
      .top {
        display: none;
      }
    }
  }
  @keyframes animation {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  .mobile-menu-wrap {
    width: var(--m-menu-width);
    height: 100vh;
    background-color: var(--bg-modal-color);
    background-image: url('@/assets/images/bg/m-menu.jpg');
    background-size: cover;
    position: absolute;
    top: 0;
    left: calc(0px - var(--m-menu-width));
    z-index: 9999;
    transition: left 0.8s ease;
    .mobile-menu {
      padding: 20px;
      width: var(--m-menu-width);
      height: 100%;
      background-color: var(--bg-meun-wrap-color);
      transition: left 0.8s ease;
      .scorll-wrap {
        height: 100%;
        overflow-y: auto;
        padding: 0px 0 0px 20px;
        .avatar-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 25px;
          img {
            margin-left: -10px;
            width: 95px;
            height: 95px;
            border-radius: 50%;
            border: rgba(144, 147, 153, 0.23) 5px solid;
            transition: all 1.2s ease;
            &:hover {
              // transform: rotate(360deg);
              // border-color: var(--theme-color);
            }
          }
        }
        .top-close {
          position: absolute;
          top: 10px;
          left: calc(var(--m-menu-width) + 10px);
          background-color: var(--bg-content-color);
          padding: 10px;
          border-radius: var(--border-radius-2);
          .iconfont {
            font-size: 14px;
            color: var(--text-color);
            &:hover {
              color: var(--theme-color);
            }
          }
        }
        .serch-input-wrap {
          height: 25px;
          border-radius: 5px;
          border: 1px solid var(--text-color);
          margin-bottom: 20px;
          position: relative;
          .iconfont {
            font-size: 20px;
            position: absolute;
            top: 2px;
            right: 10px;
            color: var(--text-color);
          }
          &:hover {
            border-color: var(--theme-light-color-3);
            .iconfont {
              color: var(--theme-light-color-3);
            }
          }
        }
      }
    }
    .music-play-wrap {
      position: absolute;
      top: 20px;
      left: 0;
      width: 100%;
      height: 60px;
    }
  }
  .mMenuShow {
    left: 0 !important;
  }
  .smooth {
    scroll-behavior: smooth; // 平滑滚动
  }
  .layout-content-wrap {
    position: relative;
    width: 100%;
    height: 100vh;
    overflow-y: auto;
    overflow-x: hidden;
    left: 0;
    transition: left 0.8s ease;
    .header-wrap {
      width: 100%;
      height: 60px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px;
      // background: var(--bg-wrap-light-color-3);
      background: var(--bg-menu-color);
      border: 1px solid transparent;
      border-bottom: 1px solid #fff;
      transition: all 0.8s ease;
      position: fixed;
      left: 0;
      top: 0;
      z-index: 999;
      border-radius: 0px;
      font-weight: 600;
      &:hover {
        background: var(--bg-menu-hover-color);
        border-bottom: 1px solid var(--theme-color);
      }
      .title-text {
        font-size: 20px;
        padding: 5px 10px;
        background-color: var(--theme-light-color-9);
        border-radius: 5px;
        color: var(--theme-color);
      }
      .app-title {
        display: flex;
        align-items: center;
        .title-sub-text {
          padding-top: 3px;
          color: var(--text-color);
          text-shadow: var(--text-shadow);
        }
        .title-text {
          line-height: 20px;
        }
        &:hover {
          .title-text {
            color: #fff;
            background-color: var(--theme-light-color);
          }
          .title-sub-text {
            color: var(--theme-color);
          }
        }
      }

      .right-nav-info {
        height: 100%;
        display: flex;
        align-items: center;
        position: relative;

        .menu-wrap {
          height: 100%;
          position: absolute;
          right: -616px;
          transition: right 1s ease;
        }
        .menuShow {
          right: v-bind(avatarWidth);
        }
        .secrh-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          width: v-bind(avatarWidth);
          .iconfont {
            font-size: 24px;
            color: var(--text-color);
          }
          &:hover {
            .iconfont {
              color: var(--theme-light-color-3);
            }
          }
        }
        .avatar-wrap {
          width: v-bind(avatarWidth);
          img {
            margin-left: 20px;
            width: 40px;
            height: 40px;
            border-radius: 50%;
          }
        }
      }
    }

    .flutter {
      width: calc(100% - 36px);
      background-color: var(--bg-menu-color);
      background-image: none;
      position: fixed;
      left: 18px;
      top: 20px;
      border-radius: var(--border-radius-2);
      word-break: keep-all;
      border: 1px solid var(--bg-menu-border-color);
      &:hover {
        border: 1px solid var(--theme-color);
      }
    }
    .header-hide {
      top: -60px;
    }

    .rightHeader {
      left: var(--m-menu-width);
    }
    .rightHeader.flutter {
      left: calc(var(--m-menu-width) + 2.5%);
    }

    .mobile-header-wrap {
      padding-left: 14px;
      .iconfont {
        font-size: 25px;
        color: var(--text-color);
        &:hover {
          color: var(--theme-color);
        }
      }
    }

    .mobile-header-wrap.flutter {
      width: calc(100% - 24px);
      left: 12px;
      top: 12px;
    }

    .mobile-header-wrap.flutter.rightHeader {
      left: calc(var(--m-menu-width) + 2.5%);
    }
  }
  .mainRight {
    left: var(--m-menu-width);
  }
  .top-set {
    position: fixed;
    right: 10px;
    bottom: 20px;
    z-index: 99999;
    width: 40px;
    .top,
    .set {
      // padding: 5px 12px;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: var(--bg-wrap-color);
      color: var(--theme-color);
      border-radius: 5px;
      border: 1px solid var(--theme-light-color-9);
      box-shadow: 0 1px 20px 10px rgba(255, 255, 255, 0.394);
    }
    .top {
      opacity: 0;
      transition: opacity 0.8s ease;
    }
    .topShow {
      opacity: 1;
    }
    .set {
      height: 40px;
      padding: 12px;
      margin-top: 10px;
      .icon {
        color: var(--theme-color);
        &:hover {
          // animation: quan 3s infinite linear;
          transform: rotateY(30deg);
        }
      }
    }
  }

  .set-wrap {
    position: fixed;
    right: 60px;
    bottom: -140px;
    height: 120px;
    max-width: 380px;
    min-width: 200px;
    background-color: transparent;
    z-index: 99999;
    border-radius: var(--border-radius-2);
    display: flex;
    transition: bottom 0.8s ease;
    .theme-wrap {
      width: 120px;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 10px;
      border-radius: var(--border-radius-2);
      background-color: var(--bg-wrap-light-color);
      background-image: url('@/assets/images/bg/bg-set3.jpg');
      background-size: 100% 160%;
      .theme-item {
        width: 50px;
        height: 100%;
        line-height: 100px;
        text-align: center;
        margin: 0 5px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
    .set-item {
      border-radius: var(--border-radius-2);
      color: var(--text-color);
      box-shadow: 0 1px 20px 10px rgba(255, 255, 255, 0.394);
      background-color: var(--bg-content-color);
      border: 1px solid var(--theme-light-color-3);
      color: var(--text-color);
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: center;
      img {
        border-radius: var(--border-radius-2);
      }
    }
    .bg-img-wrap {
      margin-left: 10px;
      width: 120px;
      display: flex;
      flex-wrap: wrap;
      padding: 10px;
      border-radius: var(--border-radius-2);
      background-color: var(--bg-wrap-light-color);
      background-image: url('@/assets/images/bg/bg-set3.jpg');
      background-size: 100% 200%;
      background-position: 0 55%;
      .bg-img-item {
        width: 40px;
        height: 40px;
        text-align: center;
        line-height: 40px;
        margin: 5px;
      }
      .cursor-effect {
        width: 90px;
        margin-left: 5px;
      }
    }
    .font-wrap {
      margin-left: 10px;
      width: 60px;
      display: flex;
      flex-direction: column;
      padding: 10px;
      border-radius: var(--border-radius-2);
      background-color: var(--bg-wrap-light-color);
      background-color: var(--bg-wrap-light-color);
      background-image: url('@/assets/images/bg/bg-set3.jpg');
      background-size: 100% 140%;
      background-position: 0 80%;
      .font-item {
        width: 40px;
        height: 40px;
        line-height: 40px;
        margin: 5px 0;
        text-align: center;
      }
    }
    & > div {
      box-sizing: border-box;
      box-shadow: var(--box-shadow);
    }
  }

  .music-player-wrap {
    position: fixed;
    right: 60px;
    bottom: -120px;
    height: 120px;
    width: 340px;
    background-color: transparent;
    z-index: 99999;
    border-radius: var(--border-radius-2);
    display: flex;
    transition: bottom 0.8s ease;
  }
  .search-home-wrap {
    position: fixed;
    width: 100vw;
    height: 100vh;
    top: -150vh;
    left: 0;
    z-index: 999;
    background-color: transparent;
    transition: top 1s ease;
  }
  .is-show-search {
    top: 0 !important;
  }
  .playerShow {
    bottom: 20px;
  }
  .setShow {
    bottom: 20px;
  }
}
.nobg {
  background: var(--under-background) !important;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

// Y轴旋转动画
@keyframes quan {
  0% {
    transform: rotateY(0deg);
  }
  50% {
    transform: rotateY(180deg);
  }
  100% {
    transform: rotateY(360deg);
  }
}
.icon-sousuo1 {
  text-shadow: var(--text-shadow);
}
</style>

<style lang="scss">
.dark {
  .header-wrap {
    background-image: none !important;
  }
  .layout-wrap {
    background: #222 !important;
  }
}
.welcome-toast {
  font-size: 12px;
  text-wrap: nowrap;
  color: #333;
}
.font-toggle-toast {
  font-size: 12px;
  text-wrap: nowrap;
  padding-right: 12px;
}
.key-code-tip-pop {
  padding: 0 !important;
  .key-code-tip-wrap {
    padding: 15px;
    background-image: url('@/assets/images/bg/bg-set3.jpg');
    background-size: 100% 130%;
    background-position: 0 110%;
  }
}
</style>

<style lang="scss">
//  * @page-common-layout:
//  *  - <div class="page-wrap">
//  *    - <PageTopCover  />
//  *     - <div class="page-container-wrap">
//   *     - <div class="max-width-wrap">
//  *        - <div class="page-content-inner">
//  *          - <当前页面内容 />
//  *        - </div>
//  *      - </div>
//  *    - </div>
//  *  - </div>
// 页面共给样式
.page-wrap {
  width: 100%;
  height: 100%;

  .page-container-wrap {
    .max-width-wrap {
      max-width: var(--content-max-width);
      margin: 0 auto;
      .page-content-inner {
        padding: 30px 0 20px 0;
      }
    }
  }
  .m-page-container-wrap {
    .max-width-wrap {
      max-width: var(--content-max-width-m);
      .page-content-inner {
        padding: 15px 0 15px 0;
      }
    }
  }
}
</style>
