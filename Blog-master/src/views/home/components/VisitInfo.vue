<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2025-10-13 22:32:33
 * @LastEditors: 冬七 snows_l@163.com
 * @LastEditTime: 2026-01-04 09:43:01
 * @FilePath: \BLOG\src\views\home\comments\VisitInfo.vue
-->
<template>
  <div class="visit-info">
    <div class="slider-title">
      💻 访问信息
      <div class="mac-style"></div>
    </div>
    <div class="visit-content-wrap">
      <img class="tianqi-icon" :src="getCurrentTianqiImg(state.visit.tq)" alt="" />
      <div class="visit-item-wrap">
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">📅</span>
            日期：
          </div>
          <div class="visit-value text">{{ moment(state.visit.dateTime).format('YYYY-MM-DD') }} {{ state.visit.week }}</div>
        </div>
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">🏙</span>
            IP：
          </div>
          <div class="visit-value text" v-if="state.visit.ip.length < 15">{{ state.visit.ip }}</div>

          <div class="visit-value text" v-else>
            <ToolTip :content="state.visit.ip" :placement="'bottom'">
              <div class="text" style="text-wrap: nowrap; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%">
                {{ state.visit.ip }}
              </div>
            </ToolTip>
          </div>
        </div>
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">🌃</span>
            城市：
          </div>
          <div class="visit-value text">{{ state.visit.location }}</div>
        </div>
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">🌐</span>
            浏览器：
          </div>
          <div class="visit-value text">{{ state.visit.browser }}</div>
        </div>
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">📱</span>
            平台：
          </div>
          <div class="visit-value text">{{ state.visit.system }}</div>
        </div>
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">🌡</span>
            温度：
          </div>
          <div class="visit-value text">{{ state.visit.feelsLike }}</div>
        </div>
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">🌡</span>
            温度差：
          </div>
          <div class="visit-value text">{{ state.visit.low }} ~ {{ state.visit.high }}</div>
        </div>
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">🌡️</span>
            湿度：
          </div>
          <div class="visit-value text">{{ state.visit.rh }}</div>
        </div>
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">☁️</span>
            天气：
          </div>
          <div class="visit-value text">{{ state.visit.tq }}</div>
        </div>
        <div class="visit-item">
          <div class="visit-label">
            <span class="lable-icon">🌬️</span>
            风力：
          </div>
          <div class="visit-value text">{{ state.visit.fl }} {{ state.visit.fengxiang }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { getImgIcon, getDeviceInfo } from '@/utils/common';
import { reactive } from 'vue';
import { useAppStore } from '@/store/app';
import moment from 'moment';
const store = useAppStore();
const state = reactive({
  visit: {
    date: '',
    week: '',
    ip: '',
    location: '',
    browser: '',
    system: '',
    dateTime: '',
    low: '',
    high: '',
    tq: '',
    fl: '',
    rh: '',
    feelsLike: '',
    fengxiang: ''
  }
});

// 带超时的 fetch
const fetchWithTimeout = (url: string, timeout = 5000) => {
  return Promise.race([
    fetch(url),
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), timeout))
  ]);
};

const getVisitInfoFn = async () => {
  // 强制刷新：忽略旧缓存中的"本地网络"/127 数据或缺失天气数据，确保每次都能获取最新信息
  const cached = store.visitInfo;
  if (cached.ip && cached.dateTime && moment(cached.dateTime).format('YYYY-MM-DD') === moment().format('YYYY-MM-DD')) {
    const hasWeather = cached.feelsLike && cached.feelsLike !== '--' && cached.tq;
    if (!cached.ip.includes('127') && !cached.location?.includes('本地网络') && !cached.location?.includes('未知') && hasWeather) {
      state.visit = cached;
      return;
    }
    // 缓存的是无效数据或缺天气数据，继续重新获取
  }

  const now = moment();
  const dateStr = now.format('YYYY-MM-DD');
  const weekStr = '周' + ['日', '一', '二', '三', '四', '五', '六'][now.day()];

  // 1. 浏览器 & 系统信息（本地解析）
  let browser = '';
  let os = '';
  try {
    const device = getDeviceInfo();
    browser = `${device.browser.name || ''} ${device.browser.version || ''}`.trim();
    os = `${device.os.name || ''} ${device.os.version || ''}`.trim();
  } catch (e) {
    browser = navigator.userAgent.slice(0, 40);
    os = navigator.platform;
  }

  // 2+3. 直接获取网络地址（IP + 国家/省份/城市）
  // 优先使用国内接口（ipip.net），备用 ip-api.com / ipapi.co
  let ip = '';
  let address = '';
  let weatherCity = '';

  // 英文城市名 -> 中文映射表
  const cnNameMap: { country: Record<string, string>; province: Record<string, string>; city: Record<string, string> } = {
    country: { China: '中国' },
    province: {
      Beijing: '北京', Tianjin: '天津', Shanghai: '上海', Chongqing: '重庆',
      Hebei: '河北', Shanxi: '山西', Liaoning: '辽宁', Jilin: '吉林',
      Heilongjiang: '黑龙江', Jiangsu: '江苏', Zhejiang: '浙江',
      Anhui: '安徽', Fujian: '福建', Jiangxi: '江西', Shandong: '山东',
      Henan: '河南', Hubei: '湖北', Hunan: '湖南', Guangdong: '广东',
      Hainan: '海南', Sichuan: '四川', Guizhou: '贵州', Yunnan: '云南',
      Shaanxi: '陕西', Gansu: '甘肃', Qinghai: '青海', Taiwan: '台湾',
      InnerMongolia: '内蒙古', Guangxi: '广西', Tibet: '西藏',
      Ningxia: '宁夏', Xinjiang: '新疆', HongKong: '香港', Macao: '澳门'
    },
    city: {
      Beijing: '北京', Tianjin: '天津', Shanghai: '上海', Chongqing: '重庆',
      Taiyuan: '太原', Datong: '大同', Yangquan: '阳泉', Changzhi: '长治',
      Jincheng: '晋城', Shuozhou: '朔州', Jinzhong: '晋中', Yuncheng: '运城',
      Xinzhou: '忻州', Linfen: '临汾', Lvliang: '吕梁',
      Guangzhou: '广州', Shaoguan: '韶关', Shenzhen: '深圳', Zhuhai: '珠海',
      Shantou: '汕头', Foshan: '佛山', Jiangmen: '江门', Zhanjiang: '湛江',
      Maoming: '茂名', Zhaoqing: '肇庆', Huizhou: '惠州', Meizhou: '梅州',
      Shanwei: '汕尾', Heyuan: '河源', Yangjiang: '阳江', Qingyuan: '清远',
      Dongguan: '东莞', Zhongshan: '中山', Chaozhou: '潮州', Jieyang: '揭阳',
      Yunfu: '云浮', Chengdu: '成都', Zigong: '自贡', Panzhihua: '攀枝花',
      Luzhou: '泸州', Deyang: '德阳', Mianyang: '绵阳', Nanchong: '南充',
      Neijiang: '内江', Leshan: '乐山', Nanchong2: '南充', Yibin: '宜宾',
      "Guang'an": '广安', Dazhou: '达州', Yaan: '雅安', Bazhong: '巴中',
      Ziyang: '资阳', Guiyang: '贵阳', Liupanshui: '六盘水', Zunyi: '遵义',
      Anshun: '安顺', Tongren: '铜仁', Bijie: '毕节', Kaili: '凯里', DuYun: '都匀',
      Kunming: '昆明', Qujing: '曲靖', Yuxi: '玉溪', Baoshan: '保山',
      Zhaotong: '昭通', Lijiang: '丽江', Simao: '普洱', Chuxiong: '楚雄',
      Honghe: '红河', Wenshan: '文山', Xishuangbanna: '西双版纳', Dali: '大理',
      Dehong: '德宏', Nujiang: '怒江', Diqing: '迪庆', Lincang: '临沧',
      "Xi'an": '西安', Tongchuan: '铜川', Baoji: '宝鸡', Xianyang: '咸阳',
      Weinan: '渭南', Yanan: '延安', Hanzhong: '汉中', Yulin: '榆林',
      Ankang: '安康', Shangluo: '商洛',
      Harbin: '哈尔滨', Qiqihar: '齐齐哈尔', Jixi: '鸡西', Hegang: '鹤岗',
      Shuangyashan: '双鸭山', Daqing: '大庆', Yichun: '伊春', Jiamusi: '佳木斯',
      Qitaihe: '七台河', Mudanjiang: '牡丹江', Heihe: '黑河', Suihua: '绥化',
      Changchun: '长春', JilinCity: '吉林', Siping: '四平', Liaoyuan: '辽源',
      Tonghua: '通化', Baishan: '白山', Songyuan: '松原', Baicheng: '白城',
      Shenyang: '沈阳', Dalian: '大连', Anshan: '鞍山', Fushun: '抚顺',
      Benxi: '本溪', Dandong: '丹东', Jinzhou: '锦州', Yingkou: '营口',
      Fuxin: '阜新', Liaoyang: '辽阳', Panjin: '盘锦', Tieling: '铁岭',
      Chaoyang: '朝阳', Huludao: '葫芦岛'
    }
  };

  // 将英文名转换为中文
  const toCn = (en: string, type: 'country' | 'province' | 'city'): string => {
    const map = cnNameMap[type];
    return map[en] || en;
  };

  // 方式一：ipip.net 国内接口（返回格式："当前 IP：x.x.x.x  来自于：xx省xx市"）
  try {
    const ipipRes: any = await fetchWithTimeout('https://myip.ipip.net/?type=json', 5000);
    const ipipData = await ipipRes.json();
    ip = ipipData.ip || ipipData.addr || '';
    address = (ipipData.location || '').trim() || '未知';
    console.log('[访问信息] ipip.net 返回:', ipipData);
    // 提取城市用于天气查询
    const locParts = (ipipData.location || '').split(/\s+/);
    weatherCity = locParts[locParts.length - 1] || ''; // 取最后一个词作为城市
  } catch (e) {
    console.warn('[访问信息] ipip.net 失败:', e);

    // 方式二：ip-api.com（支持 lang=zh-CN 中文）
    try {
      const backupRes: any = await fetchWithTimeout('https://ip-api.com/json/?lang=zh-CN', 6000);
      if (!backupRes.ok) throw new Error(`HTTP ${backupRes.status}`);
      const backupData = await backupRes.json();
      if (backupData.status === 'success') {
        ip = backupData.query || '';
        const bParts: string[] = [];
        if (backupData.country) bParts.push(backupData.country);
        if (backupData.regionName) bParts.push(backupData.regionName);
        if (backupData.city) {
          bParts.push(backupData.city);
          weatherCity = backupData.city;
        }
        address = bParts.join(' ') || '未知';
        console.log('[访问信息] ip-api.com 返回:', backupData);
      }
    } catch (e2) {

      // 方式三：ipapi.co 国际接口（返回英文，需转中文）
      try {
        const locRes: any = await fetchWithTimeout('https://ipapi.co/json/', 6000);
        if (!locRes.ok) throw new Error(`HTTP ${locRes.status}`);
        const locData = await locRes.json();
        ip = locData.ip || '';
        const parts: string[] = [];
        if (locData.country_name) parts.push(toCn(locData.country_name, 'country'));
        if (locData.region) {
          const cnRegion = toCn(locData.region, 'province');
          if (cnRegion && cnRegion !== locData.city) parts.push(cnRegion);
        }
        if (locData.city) {
          const cnCity = toCn(locData.city, 'city');
          parts.push(cnCity);
          weatherCity = cnCity;
        }
        address = parts.join(' ') || '未知';
        console.log('[访问信息] ipapi.co 返回:', locData);
      } catch (e3) {
        console.warn('[访问信息] 全部接口均失败', e3);
        address = '本地网络';
        ip = '127.0.0.1';
      }
    }
  }

  if (!ip) { ip = '127.0.0.1'; }
  if (!address) { address = '本地网络'; }

  // 4. 获取天气（wttr.in 免费接口）
  let feelsLike = '--';
  let low = '--';
  let high = '--';
  let tq = '';
  let fl = '';
  let rh = '';
  let fengxiang = '';

  if (weatherCity && weatherCity !== '未知' && weatherCity !== '') {
    try {
      const url = `https://wttr.in/${encodeURIComponent(weatherCity)}?format=j1&lang=zh`;
      const wRes: any = await fetchWithTimeout(url, 10000);
      const wData = await wRes.json();
      const current = wData.current_condition?.[0];
      if (current) {
        feelsLike = current.temp_C ? current.temp_C + '°C' : '--°C';
        tq = current.weatherDesc?.[0]?.value || '';
        fl = current.windspeedKmph ? current.windspeedKmph + 'km/h' : '--km/h';
        rh = current.humidity ? current.humidity + '%' : '--%';
        fengxiang = current.winddir16Point || '';
        // 今日最高/最低温
        const today = wData.weather?.[0];
        if (today) {
          low = today.mintempC ? today.mintempC + '°C' : '--°C';
          high = today.maxtempC ? today.maxtempC + '°C' : '--°C';
        }
      }
      console.log('[访问信息] wttr.in 天气返回:', { current, weather: wData.weather });
    } catch (e) {
      console.warn('[访问信息] 天气查询失败:', e);
    }
  }

  state.visit = {
    ip,
    date: dateStr,
    dateTime: now.format('YYYY-MM-DD HH:mm:ss'),
    week: weekStr,
    location: address || '未知',
    browser: browser || navigator.userAgent.slice(0, 40),
    system: os || navigator.platform,
    feelsLike,
    low,
    high,
    tq,
    fl,
    rh,
    fengxiang
  };

  store.SET_VISIT_INFO(state.visit);
};
getVisitInfoFn();

// 获取当前天气icon
const getCurrentTianqiImg = (tq: string) => {
  let img = '阴.svg';
  const tianqis = ['晴', '多云', '阴', '小雨', '中雨', '大雨', '阵雨', '暴雨', '小雪', '中雪', '大雪', '雨夹雪', '雾'];
  if (tq) {
    tianqis.forEach(item => {
      if (tq.includes(item)) {
        img = item + '.svg';
      }
    });
  }
  return getImgIcon(img);
};
</script>

<style lang="scss" scoped>
.visit-info {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  background-image: linear-gradient(#ffffff00, #caf3f4 50%, #b4f6e2 100%);
  .visit-content-wrap {
    padding: 40px 0 0 0;
    position: relative;
    background-size: 30% 30%;
    background-repeat: no-repeat;
    background-position: right;
    min-height: 305px;
    .tianqi-icon {
      width: 28%;
      height: 28%;
      position: absolute;
      top: 10px;
      right: 10px;
      animation: cloudAnimation 2s linear infinite;
    }
    .visit-item-wrap {
      position: absolute;
      top: 40px;
      left: 0px;
      width: 100%;
      padding: 0 20px 20px 20px;
      z-index: 99;
    }
    .visit-item {
      color: #222;
      display: flex;
      justify-content: flex-start;
      margin: 10px 0;
      .visit-label {
        text-align: left;
        width: 90px;
        .lable-icon {
          display: inline-block;
          width: 20px;
          text-align: center;
        }
      }
      .visit-value {
        width: calc(100% - 90px);
        // 使用系统默认字体确保IP地址/版本号中的"."正常显示
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      }
    }
    .visit-tip {
      margin-top: 20px;
      color: #222;
    }
  }
}

@keyframes cloudAnimation {
  0% {
    transform: translate(0px);

    opacity: 0.8;
  }
  50% {
    transform: translate(8px);
    opacity: 1;
  }
  100% {
    transform: translate(0px);
    opacity: 0.8;
  }
}
</style>
