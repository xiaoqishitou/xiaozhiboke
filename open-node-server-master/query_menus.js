const db = require('./src/utils/connDB');

async function queryMenus() {
  try {
    console.log('=== 查询所有菜单 ===\n');
    
    const menuSql = 'SELECT menu_id, parent_id, menu_name, menu_type FROM sys_menu ORDER BY parent_id, order_num';
    const menuResult = await db.queryAsync(menuSql);
    
    console.log('菜单列表:');
    console.log(menuResult.results);
    
    const menuIds = menuResult.results.map(m => m.menu_id).join(',');
    console.log('\n所有菜单ID:', menuIds);
    
    console.log('\n=== 更新管理员角色的菜单权限 ===\n');
    
    const updateSql = 'UPDATE sys_role SET menu_ids = ? WHERE role_id = 1';
    const updateResult = await db.queryAsync(updateSql, [menuIds]);
    
    console.log('更新成功！');
    console.log(updateResult);
    
    console.log('\n=== 验证更新结果 ===\n');
    
    const verifySql = 'SELECT * FROM sys_role WHERE role_id = 1';
    const verifyResult = await db.queryAsync(verifySql);
    
    console.log('管理员角色信息:');
    console.log(verifyResult.results);
    
    process.exit(0);
  } catch (error) {
    console.error('查询失败:', error);
    process.exit(1);
  }
}

queryMenus();