const http = require('http');
const forge = require('node-forge');

const publicKeyPem = `-----BEGIN PUBLIC KEY-----
MFwwDQYJKoZIhvcNAQEBBQADSwAwSAJBANyotBECMF9jwfwuFLjcS/u075Ey4grB
y84j1TJ+sd/onQVPfAp//VLX9BeCJ405YrzXk9WkIt2JWfO2D/dT94MCAwEAAQ==
-----END PUBLIC KEY-----`;

function encryptPwd(txt) {
  const publicKey = forge.pki.publicKeyFromPem(publicKeyPem);
  const encrypted = publicKey.encrypt(txt);
  return forge.util.encode64(encrypted);
}

function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (error) {
          resolve({ body, statusCode: res.statusCode });
        }
      });
    });
    req.on('error', (error) => {
      reject(error);
    });
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function testCaptcha() {
  try {
    const options = {
      hostname: 'localhost',
      port: 3333,
      path: '/sys/captchaImage',
      method: 'GET'
    };
    const response = await makeRequest(options);
    console.log('验证码接口响应:', response);
    return response;
  } catch (error) {
    console.error('验证码接口调用失败:', error.message);
    return null;
  }
}

async function testRegister(username, password, code) {
  try {
    const encryptedPassword = encryptPwd(password);
    const options = {
      hostname: 'localhost',
      port: 3333,
      path: '/sys/register',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(JSON.stringify({ username, password: encryptedPassword, confirmPassword: encryptedPassword, code }))
      }
    };
    const response = await makeRequest(options, { username, password: encryptedPassword, confirmPassword: encryptedPassword, code });
    console.log('注册接口响应:', response);
    return response;
  } catch (error) {
    console.error('注册接口调用失败:', error.message);
    return null;
  }
}

async function testLogin(username, password, code) {
  try {
    const encryptedPassword = encryptPwd(password);
    const options = {
      hostname: 'localhost',
      port: 3333,
      path: '/sys/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(JSON.stringify({ username, password: encryptedPassword, code }))
      }
    };
    const response = await makeRequest(options, { username, password: encryptedPassword, code });
    console.log('登录接口响应:', response);
    return response;
  } catch (error) {
    console.error('登录接口调用失败:', error.message);
    return null;
  }
}

async function testGetInfo(token) {
  try {
    const options = {
      hostname: 'localhost',
      port: 3333,
      path: '/sys/getInfo',
      method: 'GET',
      headers: {
        'Cookie': `bs-cookie=${token}`
      }
    };
    const response = await makeRequest(options);
    console.log('获取用户信息响应:', response);
    return response;
  } catch (error) {
    console.error('获取用户信息失败:', error.message);
    return null;
  }
}

async function main() {
  console.log('=== 开始测试注册登录功能 ===\n');
  
  console.log('1. 测试获取验证码...');
  const captcha = await testCaptcha();
  if (!captcha) {
    console.log('无法获取验证码，使用默认验证码 "vvvv"');
  }
  
  const testUser = 'testuser_' + Date.now();
  const testPwd = 'test123456';
  const code = captcha?.text?.toLowerCase() || 'vvvv';
  
  console.log('\n2. 测试注册新用户...');
  const registerResult = await testRegister(testUser, testPwd, code);
  
  if (registerResult && registerResult.code === 200) {
    console.log('\n3. 测试登录...');
    const loginResult = await testLogin(testUser, testPwd, code);
    
    if (loginResult && loginResult.code === 200) {
      console.log('\n4. 测试获取用户信息...');
      await testGetInfo(loginResult.token);
    }
  }
  
  console.log('\n5. 测试管理员登录...');
  const adminLogin = await testLogin('admin', 'admin123', 'vvvv');
  
  console.log('\n=== 测试完成 ===');
}

main();