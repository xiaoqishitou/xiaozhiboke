const db = require('./src/utils/connDB');
const { encrypt } = require('./src/utils/node-rsa');

async function resetAdminPassword() {
  try {
    console.log('=== 重置管理员密码 ===\n');
    
    const newPassword = 'admin123';
    const encryptedPassword = encrypt(newPassword);
    
    console.log('原始密码:', newPassword);
    console.log('加密后密码:', encryptedPassword);
    
    console.log('\n=== 更新数据库 ===\n');
    
    const updateSql = 'UPDATE sys_user SET password = ? WHERE user_name = ?';
    const updateResult = await db.queryAsync(updateSql, [encryptedPassword, 'admin']);
    
    console.log('更新成功！');
    console.log('影响行数:', updateResult.results.affectedRows);
    
    console.log('\n=== 验证更新结果 ===\n');
    
    const verifySql = 'SELECT user_id, user_name, password FROM sys_user WHERE user_name = ?';
    const verifyResult = await db.queryAsync(verifySql, ['admin']);
    
    console.log('管理员信息:');
    console.log(verifyResult.results);
    
    console.log('\n✅ 管理员密码已成功重置为: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('重置失败:', error);
    process.exit(1);
  }
}

resetAdminPassword();