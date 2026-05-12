const axios = require('axios');
const tough = require('tough-cookie');

// 创建cookie jar
const cookieJar = new tough.CookieJar();

const api = axios.create({
  baseURL: 'http://localhost:3333',
  jar: cookieJar,
  withCredentials: true,
  headers: {
    'blog-token-unauth': 'true'
  }
});

// 测试登录
async function testLogin() {
  try {
    const response = await api.post('/login', {
      username: 'admin',
      password: '123456'
    });
    console.log('登录成功:', response.data);
    return true;
  } catch (error) {
    console.error('登录失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试发表文章
async function testAddArticle() {
  try {
    const response = await api.post('/article/add', {
      title: '测试文章',
      subTitle: '这是一篇测试文章',
      cover: 'https://example.com/cover.jpg',
      content: '<h1>测试文章内容</h1><p>这是一篇测试文章的内容</p>',
      type: 1,
      isPreview: 0,
      labels: '测试,文章',
      game: 0
    });
    console.log('发表文章成功:', response.data);
    return true;
  } catch (error) {
    console.error('发表文章失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试修改文章
async function testEditArticle() {
  try {
    // 先获取文章列表，找到第一篇文章的ID
    const listResponse = await api.get('/article/list', {
      params: {
        page: 1,
        size: 10
      }
    });
    
    if (listResponse.data.data && listResponse.data.data.length > 0) {
      const articleId = listResponse.data.data[0].id;
      console.log('要修改的文章ID:', articleId);
      
      const editResponse = await api.put('/article/edit', {
        id: articleId,
        title: '修改后的测试文章',
        subTitle: '这是修改后的测试文章',
        cover: 'https://example.com/cover.jpg',
        content: '<h1>修改后的测试文章内容</h1><p>这是修改后的测试文章的内容</p>',
        type: 1,
        isPreview: 0,
        labels: '测试,文章,修改',
        game: 0
      });
      console.log('修改文章成功:', editResponse.data);
      return true;
    } else {
      console.log('没有找到文章，跳过修改测试');
      return true;
    }
  } catch (error) {
    console.error('修改文章失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试删除文章
async function testDeleteArticle() {
  try {
    // 先获取文章列表，找到第一篇文章的ID
    const listResponse = await api.get('/article/list', {
      params: {
        page: 1,
        size: 10
      }
    });
    
    if (listResponse.data.data && listResponse.data.data.length > 0) {
      const articleId = listResponse.data.data[0].id;
      console.log('要删除的文章ID:', articleId);
      
      const deleteResponse = await api.delete(`/article/del/${articleId}`);
      console.log('删除文章成功:', deleteResponse.data);
      return true;
    } else {
      console.log('没有找到文章，跳过删除测试');
      return true;
    }
  } catch (error) {
    console.error('删除文章失败:', error.response?.data || error.message);
    return false;
  }
}

// 运行所有测试
async function runTests() {
  console.log('开始测试发表文章功能...');
  
  // 测试发表文章
  await testAddArticle();
  
  // 测试修改文章
  await testEditArticle();
  
  // 测试删除文章
  await testDeleteArticle();
  
  console.log('所有测试完成');
}

// 检查是否安装了必要的依赖
if (!require.resolve('axios', { paths: [__dirname] }) || !require.resolve('tough-cookie', { paths: [__dirname] }) || !require.resolve('axios-cookiejar-support', { paths: [__dirname] })) {
  console.log('缺少必要的依赖，正在安装...');
  const { execSync } = require('child_process');
  execSync('npm install axios tough-cookie axios-cookiejar-support', { stdio: 'inherit' });
  console.log('依赖安装完成');
  // 重新运行测试
  runTests();
} else {
  runTests();
}
