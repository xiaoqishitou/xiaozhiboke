/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-08 09:34:27
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-12-27 10:50:31
 * @FilePath: /BLOG/src/utils/theme.ts
 */

import { useAppStore } from '@/store/app';

// 获取当前主题
export const getDark = (): 'dark' | 'light' => {
  return Array.from(document.documentElement.classList).includes('dark') ? 'dark' : 'light';
};

// 设置主题
export const setDark = (isDark: boolean): void => {
  if (isDark) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('isDark', 'true');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('isDark', 'false');
  }
  useAppStore().SET_DARK(isDark);
};

// 处理主题样式
export const setPrimaryColor = (theme: string): void => {
  document.documentElement.style.setProperty('--theme-color', theme);
  for (let i = 1; i <= 9; i++) {
    document.documentElement.style.setProperty(`--theme-light-color`, `${getLightColor(theme, 0.3)}`);
    document.documentElement.style.setProperty(`--theme-light-color-${i}`, `${getLightColor(theme, i / 10)}`);
  }
  for (let i = 1; i <= 9; i++) {
    document.documentElement.style.setProperty(`--el-color-primary-dark-${i}`, `${getDarkColor(theme, i / 10)}`);
  }
};

// 处理字体
export const setFontFamily = (font: string): void => {
  document.documentElement.style.setProperty('--font-family', font);
};

// hex颜色转rgb颜色
export const hexToRgb = (str: string): number[] => {
  str = str.replace('#', '');
  const hexs = str.match(/../g);
  if (!hexs || hexs.length !== 3) {
    throw new Error('Invalid hex color');
  }
  const rgb = hexs.map(hex => parseInt(hex, 16));
  return rgb;
};

// rgb颜色转Hex颜色
export const rgbToHex = (r: number, g: number, b: number): string => {
  const hexs = [r.toString(16), g.toString(16), b.toString(16)].map(hex => (hex.length === 1 ? `0${hex}` : hex));
  return `#${hexs.join('')}`;
};

// 变浅颜色值
export const getLightColor = (color: string, level: number): string => {
  const rgb = hexToRgb(color);
  for (let i = 0; i < 3; i++) {
    rgb[i] = Math.floor((255 - rgb[i]) * level + rgb[i]);
  }
  return rgbToHex(rgb[0], rgb[1], rgb[2]);
};

// 变深颜色值
export const getDarkColor = (color: string, level: number): string => {
  const rgb = hexToRgb(color);
  for (let i = 0; i < 3; i++) {
    rgb[i] = Math.floor(rgb[i] * (1 - level));
  }
  return rgbToHex(rgb[0], rgb[1], rgb[2]);
};

// 产生混合背景色
export const getBgColor = (color: string, level: number): string => {
  const rgb = hexToRgb(color);
  for (let i = 0; i < 3; i++) {
    rgb[i] = Math.floor((rgb[i] + level) % 255);
  }
  return rgbToHex(rgb[0], rgb[1], rgb[2]);
};

// 产生随机背景色
export const getRandomColor = (): string => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return rgbToHex(r, g, b);
};

// 添加透明度
export const addOpacity = (color: string, opacity: number) => {
  const rgb = hexToRgb(color);
  return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${opacity})`;
};

// 根据时间设置主题
export const autoToggleTheme = (): void => {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 23) {
    setDark(false);
  } else {
    setDark(true);
  }
};
