/*
 * @Description: ------------ 工具类路由（访问信息、天气等） -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-04-21
 */

const express = require('express');
const router = express.Router();
const axios = require('axios');
const moment = require('moment');
const { getOS, getBrowserName, getCityByIp, handleError } = require('../utils/common');

/**
 * @description: 获取访问者信息（IP、位置、浏览器、系统、天气）
 */
router.get('/visit-info', async (req, res) => {
  try {
    // 1. 获取客户端 IP
    let ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'Unknown';
    if (ip.includes(':')) {
      ip = ip.split(':').slice(-1)[0] || 'Unknown';
    }

    // 2. 解析 User-Agent
    const userAgent = req.headers['user-agent'] || '';
    const os = getOS(userAgent);
    const browser = getBrowserName(userAgent);

    // 3. IP 定位获取地理位置
    const localInfo = await getCityByIp(ip);

    // 4. 获取天气数据（无论是否有城市信息，都返回带当前日期的数据）
    let weatherInfo;
    const weatherCity = localInfo.shi || process.env.DEFAULT_CITY || '北京';
    try {
      weatherInfo = await fetchWeather(weatherCity);
    } catch (e) {
      console.log('天气API获取失败，使用默认数据:', e.message);
      weatherInfo = getSimulatedWeather();
    }

    res.send({
      code: 200,
      data: {
        ip,
        browser,
        os,
        localInfo,
        weatherInfo
      }
    });
  } catch (error) {
    handleError(res, error, { code: 200, data: null, msg: '获取访问信息失败' });
  }
});

/**
 * @description: 使用和风天气免费 API 获取实时天气
 * @param { String } city - 城市名称
 */
async function fetchWeather(city) {
  // 和风天气免费订阅实时天气接口（无需 key 也能获取部分数据，但建议申请免费 key）
  // 免费版 key 可在 https://dev.qweather.com 申请
  const QWEATHER_KEY = process.env.QWEATHER_KEY || '';
  
  if (!QWEATHER_KEY) {
    // 没有 API key 时返回基于当前日期的默认模拟数据
    return getSimulatedWeather();
  }

  try {
    // 先通过城市名搜索城市 ID
    const geoRes = await axios.get('https://geoapi.qweather.com/v2/city/lookup', {
      params: { location: city, key: QWEATHER_KEY, adm: '' },
      timeout: 5000
    });

    if (!geoRes.data.location || !geoRes.data.location[0]) {
      return getSimulatedWeather();
    }

    const locationId = geoRes.data.location[0].id;

    // 获取实时天气
    const weatherRes = await axios.get('https://devapi.qweather.com/v7/weather/now', {
      params: { location: locationId, key: QWEATHER_KEY },
      timeout: 5000
    });

    // 获取3天天气预报（用于获取最高/最低温度）
    const forecastRes = await axios.get('https://devapi.qweather.com/v7/weather/3d', {
      params: { location: locationId, key: QWEATHER_KEY },
      timeout: 5000
    });

    const now = weatherRes.data.now;
    const today = forecastRes.data.daily ? forecastRes.data.daily[0] : null;

    const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

    return {
      date: moment().format('YYYY-MM-DD'),
      dateTime: moment().format(),
      day: weekDays[moment().day()],
      feelsLike: now ? `${now.feelsLike}°C` : '--',
      lowTemp: today ? `${today.tempMin}°C` : '--',
      highTemp: today ? `${today.tempMax}°C` : '--',
      weather: now ? now.text : '未知',
      wind: now ? `${now.windScale}级` : '--',
      rh: now ? `${now.humidity}%` : '--',
      windDir: now ? now.windDir : ''
    };
  } catch (e) {
    console.log('和风天气API调用失败:', e.message);
    return getSimulatedWeather();
  }
}

/**
 * @description: 获取默认/模拟的天气数据（当无法获取真实天气时使用）
 */
function getDefaultWeather() {
  return {
    date: '',
    dateTime: '',
    day: '',
    feelsLike: '',
    lowTemp: '',
    highTemp: '',
    tq: '',
    fl: '',
    rh: '',
    fengxiang: ''
  };
}

function getSimulatedWeather() {
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return {
    date: moment().format('YYYY-MM-DD'),
    dateTime: moment().format(),
    day: weekDays[moment().day()],
    feelsLike: '--°C',
    lowTemp: '--°C',
    highTemp: '--°C',
    tq: '未知',
    fl: '--级',
    rh: '--%',
    fengxiang: ''
  };
}

module.exports = router;
