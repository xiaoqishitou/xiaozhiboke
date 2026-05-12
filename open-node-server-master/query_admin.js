const db = require('./src/utils/connDB');

async function queryAdmin() {
  try {
    console.log('=== 查询管理员账号 ===\n');
    
    const sql = 'SELECT user_id, user_name, nick_name, password, role, status, del_flag FROM sys_user';
    const result = await db.queryAsync(sql);
    
    console.log('用户列表:');
    console.log(result.results);
    
    console.log('\n=== 查询角色信息 ===\n');
    
    const roleSql = 'SELECT * FROM sys_role';
    const roleResult = await db.queryAsync(roleSql);
    
    console.log('角色列表:');
    console.log(roleResult.results);
    
    process.exit(0);
  } catch (error) {
    console.error('查询失败:', error);
    process.exit(1);
  }
}

queryAdmin();