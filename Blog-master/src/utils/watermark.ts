/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-02-24 09:50:53
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-11 15:50:02
 * @FilePath: \BLOG\src\utils\watermark.js
 */

interface WatermarkConfig {
  width?: number; // 水印画布的宽度
  height?: number; // 水印画布的高度
  font?: string; // 字体样式
  rotate?: number; // 旋转角度，负数表示逆时针
  fillColor?: string; // 填充颜色
  textAlign?: string; // 文本对齐方式
}

const watermark = {
  set: (_str: string, _config?: WatermarkConfig): void => {}
};

const setWatermark = (str: string, config: WatermarkConfig = {}): string => {
  const id = '1.23452384164.123412416';

  if (document.getElementById(id) !== null) {
    document.body.removeChild(document.getElementById(id)!);
  }

  // 创建一个画布
  const can = document.createElement('canvas');
  // 设置画布的长宽
  can.width = config.width || 200;
  can.height = config.height || 100;

  const cans = can.getContext('2d');
  if (!cans) {
    throw new Error('Canvas context is not available');
  }

  // 旋转角度
  cans.rotate(((config.rotate || -15) * Math.PI) / 180);
  cans.font = config.font || '14px Vedana';
  // 设置填充绘画的颜色、渐变或者模式
  cans.fillStyle = config.fillColor || 'rgba(200, 200, 200, 0.40)';
  // 设置文本内容的当前对齐方式
  cans.textAlign = (config.textAlign || 'left') as CanvasTextAlign;
  // 设置在绘制文本时使用的当前文本基线
  cans.textBaseline = 'middle';
  // 在画布上绘制填色的文本（输出的文本，开始绘制文本的X坐标位置，开始绘制文本的Y坐标位置）
  cans.fillText(str, can.width / 8, can.height / 2);

  const div = document.createElement('div');
  div.id = id;
  div.style.pointerEvents = 'none';
  div.style.top = '30px';
  div.style.left = '0px';
  div.style.position = 'fixed';
  div.style.zIndex = '100000';
  div.style.width = document.documentElement.clientWidth + 'px';
  div.style.height = document.documentElement.clientHeight + 'px';
  div.style.background = `url(${can.toDataURL('image/png')}) left top repeat`;
  document.body.appendChild(div);
  return id;
};

// 该方法只允许调用一次
/**
 *
 * @param {string} str 水印文本
 * @param {WatermarkConfig} config 水印配置 以及默认值
 *        {
 *          width: 200, // 水印画布的宽度
 *          height: 100, // 水印画布的高度
 *          font: '14px Vedana', // 字体样式
 *          rotate: -15, // 旋转角度，负数表示逆时针
 *          fillColor: 'rgba(200, 200, 200, 0.40)', // 填充颜色
 *          textAlign: 'left' // 文本对齐方式
 *        }
 */
watermark.set = (str: string, config: WatermarkConfig = {}): void => {
  let id = setWatermark(str, config);
  setInterval(() => {
    if (document.getElementById(id) === null) {
      id = setWatermark(str, config);
    }
  }, 500);
  window.onresize = () => {
    setWatermark(str);
  };
};

export default watermark;
