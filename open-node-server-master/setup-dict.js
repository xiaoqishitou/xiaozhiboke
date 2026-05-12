const db = require('./src/utils/connDB');

// 查询现有的文章类型和标签
async function checkExistingDict() {
  try {
    const res = await db.queryAsync('SELECT * FROM sys_dict WHERE dictType IN (\'article_type\', \'blog_label\')');
    console.log('现有字典记录:', res.results);
    return res.results;
  } catch (err) {
    console.error('查询字典失败:', err);
    return [];
  }
}

// 添加文章类型
async function addArticleTypes() {
  const types = [
    { label: '前端', value: '1', dictType: 'article_type', pid: 0, sort: 1 },
    { label: '后端', value: '2', dictType: 'article_type', pid: 0, sort: 2 },
    { label: '其他分享', value: '3', dictType: 'article_type', pid: 0, sort: 3 }
  ];

  for (const type of types) {
    try {
      // 检查是否已存在
      const existing = await db.queryAsync(`SELECT * FROM sys_dict WHERE dictType = '${type.dictType}' AND value = '${type.value}'`);
      if (existing.results.length === 0) {
        await db.queryAsync(
          'INSERT INTO sys_dict (label, value, dictType, pid, sort, createTime, updateTime, createBy, remark, role_key, role_str, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [type.label, type.value, type.dictType, type.pid, type.sort, new Date(), new Date(), 'admin', '', 'admin', '管理员', 1]
        );
        console.log(`添加文章类型: ${type.label}`);
      } else {
        console.log(`文章类型已存在: ${type.label}`);
      }
    } catch (err) {
      console.error(`添加文章类型失败: ${type.label}`, err);
    }
  }
}

// 添加文章标签
async function addArticleLabels() {
  const labels = [
    { label: 'JavaScript', value: 'JavaScript', dictType: 'blog_label', pid: 0, sort: 1 },
    { label: 'Vue', value: 'Vue', dictType: 'blog_label', pid: 0, sort: 2 },
    { label: 'React', value: 'React', dictType: 'blog_label', pid: 0, sort: 3 },
    { label: 'Node.js', value: 'Node.js', dictType: 'blog_label', pid: 0, sort: 4 },
    { label: 'TypeScript', value: 'TypeScript', dictType: 'blog_label', pid: 0, sort: 5 },
    { label: 'CSS', value: 'CSS', dictType: 'blog_label', pid: 0, sort: 6 },
    { label: 'HTML', value: 'HTML', dictType: 'blog_label', pid: 0, sort: 7 },
    { label: '前端框架', value: '前端框架', dictType: 'blog_label', pid: 0, sort: 8 },
    { label: '后端开发', value: '后端开发', dictType: 'blog_label', pid: 0, sort: 9 },
    { label: '数据库', value: '数据库', dictType: 'blog_label', pid: 0, sort: 10 }
  ];

  for (const label of labels) {
    try {
      // 检查是否已存在
      const existing = await db.queryAsync(`SELECT * FROM sys_dict WHERE dictType = '${label.dictType}' AND value = '${label.value}'`);
      if (existing.results.length === 0) {
        await db.queryAsync(
          'INSERT INTO sys_dict (label, value, dictType, pid, sort, createTime, updateTime, createBy, remark, role_key, role_str, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [label.label, label.value, label.dictType, label.pid, label.sort, new Date(), new Date(), 'admin', '', 'admin', '管理员', 1]
        );
        console.log(`添加文章标签: ${label.label}`);
      } else {
        console.log(`文章标签已存在: ${label.label}`);
      }
    } catch (err) {
      console.error(`添加文章标签失败: ${label.label}`, err);
    }
  }
}

// 主函数
async function main() {
  console.log('开始设置文章类型和标签...');
  await checkExistingDict();
  await addArticleTypes();
  await addArticleLabels();
  console.log('文章类型和标签设置完成!');
  process.exit();
}

main();
