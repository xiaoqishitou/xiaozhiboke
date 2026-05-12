import bg1 from '@/assets/images/bg/bg1.avif';
import bg2 from '@/assets/images/bg/bg2.png';
import bg3 from '@/assets/images/bg/bg3.png';
import bg4 from '@/assets/images/bg/bg4.png';
import { rmb, rmb1 } from '@/assets/images/icon/rmb';
import { sakura, sakura2 } from '@/assets/images/icon/sakura';
import { snow, snow1, snow2 } from '@/assets/images/icon/snow';
import useResize from '@/hooks/useResize';
import { useAppStore } from '@/store/app';
import { removeEffect } from '@/utils/bgEffect';
import { CustomMessage } from '@/utils/common';
import { setDark, setFontFamily, setPrimaryColor } from '@/utils/theme';
import { Line, Particle, Snow } from 'jparticles'; // 引入粒子效果库 引入雪花效果库
import { reactive, ref, watch } from 'vue';

const { isMobi } = useResize();

interface ArticleListParams {
  page: number;
  size: number;
  type?: string;
  label?: string;
  game: number; // 添加 game 属性
}

interface Effect {
  class: any | null;
  name: string;
  playload: any;
}

interface CursorSet {
  class: any | null;
  playload: any;
}

interface BgSet {
  isImg: boolean;
  value: string | any;
}

export const useLayout = () => {
  const state = reactive({
    bgEffectIndex: 0, // 背景特效索引
    bgImgIndex: 0,
    fontFamilyIndex: 0,
    cursorIndex: 0
  });

  const isFullscreen = ref(false);

  const bgImg = reactive({
    isImg: false,
    value: `linear-gradient(
      90deg,
      rgba(9, 188, 237, 0.2),
      rgba(7, 179, 155, 0.2) 20%,
      rgba(16, 152, 173, 0.1) 35%,
      rgba(80, 115, 184, 0.1) 50%,
      rgba(161, 102, 171, 0.1) 65%,
      rgba(222, 95, 131, 0.1) 80%,
      rgba(215, 125, 107, 0.1) 90%,
      rgba(210, 148, 85, 0.1)
    ), white`
  });

  const currentPrimaryColor = ref(localStorage.getItem('primaryColor') || '#25bbe4');

  // 切换背景特效
  const effects: Effect[] = [
    // 默认无特效
    {
      class: Snow,
      name: '樱花🌸',
      playload: {
        num: isMobi ? 1 : 1,
        maxR: 12,
        minR: 3,
        maxSpeed: 0.4,
        minSpeed: 0.1,
        swing: true,
        swingProbability: 0.1,
        spin: true,
        shape: [sakura()]
      }
    },
    {
      class: Snow,
      name: '☕️',
      playload: {
        num: isMobi ? 1 : 1,
        maxR: 12,
        minR: 3,
        maxSpeed: 0.4,
        minSpeed: 0.1,
        swing: true,
        swingProbability: 0.1,
        spin: false, // 无旋转
        shape: '@/assets/images/network/coffee.webp'
      }
    },
    {
      class: Snow,
      name: '雪花❄',
      playload: {
        num: isMobi ? 1 : 1,
        maxR: 12,
        minR: 3,
        maxSpeed: 0.4,
        minSpeed: 0.1,
        swing: true,
        swingProbability: 0.1,
        spin: true,
        shape: [snow(), snow1(), snow2()]
      }
    },
    {
      class: Snow,
      name: '硬币💰',
      playload: {
        num: isMobi ? 1 : 1,
        maxR: 12,
        minR: 3,
        maxSpeed: 0.4,
        minSpeed: 0.1,
        swing: false,
        swingProbability: 0,
        spin: false,
        shape: [rmb(), rmb1()]
      }
    },
    {
      class: Snow,
      name: '红色花瓣',
      playload: {
        num: isMobi ? 1 : 1,
        maxR: 12,
        minR: 3,
        maxSpeed: 0.4,
        minSpeed: 0.1,
        swing: true,
        swingProbability: 0.1,
        spin: true,
        shape: [sakura2()]
      }
    },
    { class: Particle, name: '颗粒', playload: { proximity: 90, range: 100 } },
    { class: Line, name: '线条', playload: { reservedLines: 12, maxDegree: 70, minDegree: 70 } },
    { class: null, name: '已关闭', playload: {} }
  ];

  const handleToggleBgEffect = () => {
    if (state.bgEffectIndex === effects.length - 1) {
      state.bgEffectIndex = 0;
    } else {
      state.bgEffectIndex++;
    }
    removeEffect();
    if (effects[state.bgEffectIndex].class) {
      new effects[state.bgEffectIndex].class('#snow', effects[state.bgEffectIndex].playload);
      CustomMessage({ msg: '背景特效切换:' + effects[state.bgEffectIndex].name });
    } else {
      CustomMessage({ msg: '背景特效已关闭' });
    }
  };

  // 切换光标样式 默认无样式
  const cursorSet: CursorSet[] = [
    {
      class: null,
      playload: {}
    },
    {
      class: (window as any).cursoreffects.clockCursor,
      playload: {}
    },
    {
      class: (window as any).cursoreffects.textFlag,
      playload: { text: 'snows_l', color: '#41BCE3' }
    },
    {
      class: (window as any).cursoreffects.bubbleCursor,
      playload: {}
    },
    {
      class: (window as any).cursoreffects.springyEmojiCursor,
      playload: { emoji: '🤷‍♂️' }
    },
    {
      class: (window as any).cursoreffects.emojiCursor,
      playload: { emoji: ['🔥', '🐬', '🦆'] }
    },
    {
      class: (window as any).cursoreffects.rainbowCursor,
      playload: { length: 3, color: ['#ff0000', '#00ff00', '#0000ff'] }
    }
  ];

  const handleToggleCursor = () => {
    if (state.cursorIndex === cursorSet.length - 1) {
      state.cursorIndex = 0;
    } else {
      state.cursorIndex++;
    }
    if ((window as any).custorEffect) {
      (window as any).custorEffect.destroy();
    }
    if (cursorSet[state.cursorIndex].class) {
      (window as any).custorEffect = new cursorSet[state.cursorIndex].class(cursorSet[state.cursorIndex].playload);
      CustomMessage({ msg: '光标拖动样式 切换成功!' });
    }
  };

  // 切换背景 默认无背景
  const bgSet: BgSet[] = [
    {
      isImg: false,
      value: `linear-gradient(
        90deg,
        rgba(9, 188, 237, 0.2),
        rgba(7, 179, 155, 0.2) 20%,
        rgba(16, 152, 173, 0.1) 35%,
        rgba(80, 115, 184, 0.1) 50%,
        rgba(161, 102, 171, 0.1) 65%,
        rgba(222, 95, 131, 0.1) 80%,
        rgba(215, 125, 107, 0.1) 90%,
        rgba(210, 148, 85, 0.1)
      ), white`
    },
    {
      isImg: false,
      value: `linear-gradient(120deg,rgba(14, 79, 244, 0.25) 0%,rgba(78, 10, 126, 0.29) 100%)`
    },
    {
      isImg: false,
      value: `linear-gradient(to right,rgba(114, 199, 218, 0.33) 0%,rgba(0, 241, 254, 0.25) 100%)`
    },
    {
      isImg: false,
      value: `linear-gradient(to right,rgba(184, 203, 184, 0.34) 0%,rgba(184, 236, 184, 0.36) 10%,rgba(181, 101, 218, 0.2) 20%,rgba(207, 108, 200, 0.28) 33%,rgba(238, 96, 155, 0.28) 66%,rgba(238, 96, 155, 0.25) 100%)`
    },
    {
      isImg: false,
      value: `linear-gradient(120deg,rgba(252, 144, 144, 0.22) 0%,rgba(235, 191, 126, 0.39) 100%)`
    },
    { isImg: true, value: bg1 },
    { isImg: true, value: bg2 },
    { isImg: true, value: bg3 },
    { isImg: true, value: bg4 }
  ];

  const handleToggleBgImg = () => {
    if (state.bgImgIndex === bgSet.length - 1) {
      state.bgImgIndex = 0;
    } else {
      state.bgImgIndex++;
    }
    bgImg.isImg = bgSet[state.bgImgIndex].isImg;
    bgImg.value = bgSet[state.bgImgIndex].value;

    CustomMessage({ msg: '背景 切换成功' });
  };

  // 切换字体
  const fontFamilys = ['喵喵体', '优设标题黑', '电影旁白体', '菜单体', '系统默认'];
  // const fontFamilys = ['喵喵体', '系统默认'];
  const handleToggleFont = () => {
    if (state.fontFamilyIndex === fontFamilys.length - 1) {
      state.fontFamilyIndex = 0;
    } else {
      state.fontFamilyIndex++;
    }
    setFontFamily(fontFamilys[state.fontFamilyIndex]);
    CustomMessage({ msg: '字体已切换为 ' + fontFamilys[state.fontFamilyIndex] });
  };

  // 设置主要颜色
  const handleToggleColor = (e: { target: { value: string } }) => {
    setPrimaryColor(e.target.value);
    currentPrimaryColor.value = e.target.value;
    localStorage.setItem('primaryColor', currentPrimaryColor.value);
    CustomMessage({ msg: '主题色 切换成功' });
  };

  // 切换主题
  const handleToggerTheme = (isDark: boolean) => {
    setDark(isDark);
    CustomMessage({ msg: isDark ? '已切换为暗黑主题' : '已切换为明亮主题' });
  };

  // 全屏/退出全屏 兼容性处理
  const appStore = useAppStore();
  const handleFullScreen = () => {
    if (!document.fullscreenElement) {
      // 进入全屏
      var requestMethod =
        document.documentElement.requestFullscreen || //W3C
        (document.documentElement as any).webkitRequestFullscreen || //Chrome等
        (document.documentElement as any).mozRequestFullscreen || //FireFox
        (document.documentElement as any).msRequestFullscreen; //IE11

      if (requestMethod) {
        requestMethod.call(document.documentElement);
        isFullscreen.value = true;
        appStore.SET_FULL_SCREEN(true);
      }
    } else {
      // 退出全屏
      if (document.exitFullscreen) {
        document.exitFullscreen();
        isFullscreen.value = false;
        appStore.SET_FULL_SCREEN(false);
      }
    }
    CustomMessage({ msg: isFullscreen.value ? '已进入全屏' : '已退出全屏' });
  };

  watch(
    () => appStore.isFullSreen,
    n => {
      isFullscreen.value = n;
    }
  );

  return {
    handleToggleBgEffect,
    handleToggleBgImg,
    handleToggleCursor,
    bgImg,
    handleToggleFont,
    handleToggleColor,
    currentPrimaryColor,
    handleToggerTheme,
    isFullscreen,
    handleFullScreen
  };
};
