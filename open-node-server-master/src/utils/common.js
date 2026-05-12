/*
 * @Description: ------ 文件描述 ------
 * @Creater: snows_l snows_l@163.com
 * @Date: 2023-04-17 09:36:26
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-01-08 09:44:00
 * @FilePath: \Backstage\Server\src\utils\common.js
 */

const moment = require('moment');
const IP2Region = require('ip2region').default;
const db = require('../utils/connDB');
const { verifyToken } = require('../utils/handleToken');
const axios = require('axios');

/**
 * @description: 根据token获取当前用户的用户信息
 * @param { String } token
 * @return { Object } 当前登录用户的用户信息
 */
function getUserInfoByToken(token) {
  const user = verifyToken(token);
  if (!user) return null;
  return db.queryAsync('select * from sys_user where user_name = ?', [user.username]).then(res => {
    return res.results[0];
  });
}

/**
 * @description 构造树型结构数据
 * @param { Array } data 数据源
 * @param { String } id id字段 默认 'id'
 * @param { String } parentId 父节点字段 默认 'parentId'
 * @param { String } children 孩子节点字段 默认 'children'
 */
function tranListToTree(data, id, parentId, children) {
  let config = {
    id: id || 'id',
    parentId: parentId || 'parentId',
    childrenList: children || 'children'
  };
  var childrenListMap = {};
  var nodeIds = {};
  var tree = [];
  for (let d of data) {
    let parentId = d[config.parentId];
    if (childrenListMap[parentId] == null) {
      childrenListMap[parentId] = [];
    }
    nodeIds[d[config.id]] = d;
    childrenListMap[parentId].push(d);
  }
  for (let d of data) {
    let parentId = d[config.parentId];
    if (nodeIds[parentId] == null) {
      tree.push(d);
    }
  }
  for (let t of tree) {
    adaptToChildrenList(t);
  }
  function adaptToChildrenList(o) {
    if (childrenListMap[o[config.id]] !== null) {
      o[config.childrenList] = childrenListMap[o[config.id]];
    }
    if (o[config.childrenList]) {
      for (let c of o[config.childrenList]) {
        adaptToChildrenList(c);
      }
    }
  }
  function setLevel(t, level) {
    t.__level__ = level;
    if (!t.children || !t.children.length) return;
    t.children.forEach(t => setLevel(t, level + 1));
  }
  tree.forEach(t => setLevel(t, 0));
  return tree;
}

/**
 * @description: 将数据库获取的菜单改为前端可用菜单
 * @param { Object } singleMenuObj
 * @return { Object } Object
 */
function perfMenuObj(singleMenuObj) {
  return {
    component: singleMenuObj.component,
    meta: {
      title: singleMenuObj.menu_name,
      icon: singleMenuObj.icon
    },
    sort: singleMenuObj.menu_sort,
    hidden: singleMenuObj.visible == 1 ? false : singleMenuObj.visible == 0 ? true : false,
    name: singleMenuObj.path,
    path: singleMenuObj.path,
    menu_id: singleMenuObj.menu_id,
    parent_id: singleMenuObj.parent_id
  };
}

// 解析User-Agent获取操作系统信息
function getOS(userAgent) {
  const osList = [
    { name: 'Windows', regex: /Windows NT/ },
    { name: 'HarmonyOS', regex: /Harmony/ },
    { name: 'iOS', regex: /iPhone/ },
    { name: 'iPadOS', regex: /iPad/ },
    { name: 'Android', regex: /Android/ },
    { name: 'Windows Phone', regex: /Windows Phone/ },
    { name: 'MacOS', regex: /Macintosh/ },
    { name: 'Linux', regex: /Linux/ }
  ];
  for (const os of osList) {
    if (os.regex.test(userAgent)) {
      return os.name;
    }
  }
  return 'Unknown';
}

function getBrowserName(userAgent) {
  if (!userAgent) return 'Unknown';
  let browserName = '';
  let userAgentMap = userAgent.split(' ');
  for (let i = 0; i < userAgentMap.length; i++) {
    if (userAgentMap[i].includes('Firefox')) {
      browserName = 'Mozilla ' + userAgentMap[i];
      break;
    } else if (userAgentMap[i].includes('Chrome')) {
      browserName = 'Google ' + userAgentMap[i];
      break;
    } else if (userAgentMap[i].includes('Safari')) {
      browserName = 'Apple ' + userAgentMap[i];
      break;
    } else if (userAgentMap[i].includes('Opera')) {
      browserName = 'Opera' + userAgentMap[i];
      break;
    } else if (userAgentMap[i].includes('Edge')) {
      browserName = 'Microsoft ' + userAgentMap[i];
      break;
    } else if (userAgentMap[i].includes('Trident')) {
      browserName = 'Internet ' + userAgentMap[i];
      break;
    }
  }
  return browserName;
}

async function getCityByIp(ip) {
  // 跳过本地/内网 IP
  if (!ip || ip === 'Unknown' || ip === '127.0.0.1' || ip.startsWith('192.168.') || ip.startsWith('10.') || ip.startsWith('172.')) {
    return {
      address: '本地网络',
      zhou: '',
      guojia: '',
      sheng: '',
      shi: '',
      xian: '',
      isp: '本地',
      ip: ip,
      adcode: ''
    };
  }

  try {
    // 使用免费的 IP-API 服务（无需 API Key，支持中文）
    const res = await axios.get('http://ip-api.com/json/' + ip, {
      params: { lang: 'zh-CN', fields: 'status,message,country,regionName,city,isp,district,query' },
      timeout: 5000
    });

    if (res.data && res.data.status === 'success') {
      const d = res.data;
      // 拼接完整地址
      let address = d.city || '';
      if (d.regionName && d.regionName !== d.city) address = d.regionName + (address ? ' ' + address : '');

      return {
        address: address || '未知地址',
        zhou: '',
        guojia: d.country || '',
        sheng: d.regionName || '',
        shi: d.city || '',
        xian: d.district || '',
        isp: d.isp || '',
        ip: d.query || ip,
        adcode: ''
      };
    }
  } catch (e) {
    console.log('IP定位服务调用失败:', e.message);
  }

  // 失败时返回默认值
  return {
    address: '未知地址',
    zhou: '',
    guojia: '',
    sheng: '',
    shi: '',
    xian: '',
    isp: '',
    ip: ip,
    adcode: ''
  };
}

// 异常处理函数
function handleError(res, error, config = { code: 500, data: null, msg: '系统异常，请联系管理员' }) {
  let errorStr = error.toString();
  if (errorStr.includes('JsonWebTokenError') || errorStr.includes('jwt')) {
    res.send({
      code: 401,
      data: null,
      msg: '401 Unauthorized'
    });
  } else if (errorStr.includes('visitor')) {
    res.send({
      code: 403,
      data: config.data,
      msg: '访客角色，没有该操作的权限',
      errMsg: errorStr
    });
  } else if (errorStr.includes('ROLE_ERROR')) {
    res.send({
      code: 403,
      data: config.data,
      msg: '权限不足，请联系管理员',
      errMsg: errorStr
    });
  } else if (errorStr.includes('RoleError')) {
    res.send({
      code: 500,
      data: config.data,
      msg: '所属角色不存在，请确认导入数据的【所属角色】或者联系管理员',
      errMsg: errorStr
    });
  } else {
    res.send({
      code: config.code,
      data: config.data,
      msg: config.msg,
      errMsg: errorStr
    });
  }
}

module.exports = {
  getUserInfoByToken,
  tranListToTree,
  perfMenuObj,
  getOS,
  getBrowserName,
  getCityByIp,
  handleError
};
