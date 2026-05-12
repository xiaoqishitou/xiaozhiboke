/*
 =====================================================
   Blog 博客系统 - 完整数据库初始化脚本（整合版）
   生成时间：2026-04-22
   
   包含内容：
     1. 数据库表结构（14 张表）
     2. 系统初始数据（菜单/角色/用户）
     3. 文章数据（6 篇示例文章）
     4. 业务数据（评论/音乐/友情链接/朋友圈/打赏/日志）
     5. 数据修复（角色/菜单清理）
   
   使用方式：
     mysql -u root -p blog < blog.sql
 =====================================================
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- =====================================================
-- 第一部分：表结构（14 张表）
-- =====================================================

-- 设置数据库密码为 xiaoqi666.
ALTER USER 'root'@'localhost' IDENTIFIED BY 'xiaoqi666.';

-- ----------------------------
-- Table structure for article
-- ----------------------------
DROP TABLE IF EXISTS `article`;
CREATE TABLE `article` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'id',
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '标题',
  `subTitle` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '描述',
  `cover` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '封面',
  `type` int NOT NULL COMMENT '类型',
  `labels` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '标签',
  `content` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '内容',
  `readCount` int NOT NULL COMMENT '阅读量',
  `shareCount` int NOT NULL COMMENT '分享量',
  `delFlag` int NOT NULL COMMENT '删除标识（1:删除 0:未删除）',
  `status` int NOT NULL COMMENT '启用状态（1：启用 0:禁用）',
  `isPreview` int NOT NULL DEFAULT 0 COMMENT '是否可以预览（1:是 否：0）',
  `game` int NOT NULL DEFAULT 0 COMMENT '是否是游戏 1:是 0:否',
  `createTime` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '创建时间',
  `updateTime` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '更新时间',
  UNIQUE INDEX `id`(`id` ASC) USING BTREE,
  INDEX `id_2`(`id` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 51 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for comment
-- ----------------------------
DROP TABLE IF EXISTS `comment`;
CREATE TABLE `comment` (
  `id` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT 'id',
  `qq` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT 'qq',
  `nickName` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '昵称',
  `avatarUrl` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '头像',
  `email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '邮箱',
  `websiteUrl` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '网站',
  `isPrivacy` int NOT NULL COMMENT '私密评论（1:是 0：否）',
  `isEmailFeekback` int NOT NULL COMMENT '邮箱通知（1:是 0:否）',
  `browser` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '浏览器',
  `os` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '平台',
  `ip` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `city` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `time` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '时间',
  `comment` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '留言',
  `articleId` int NOT NULL COMMENT '文章id',
  `pId` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT 'pId',
  `toId` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '回复的id',
  `toNickName` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '回复昵称',
  `type` int NOT NULL DEFAULT 0 COMMENT '类型：0:留言板 1:评论',
  `likeCount` int NOT NULL DEFAULT 0 COMMENT '点赞数量',
  `isCheck` int NOT NULL DEFAULT 0 COMMENT '是否审核0：否 1：是',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `id`(`id` ASC) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for donate
-- ----------------------------
DROP TABLE IF EXISTS `donate`;
CREATE TABLE `donate` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'id',
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '用户名',
  `url` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '用户主页',
  `profile` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '简介',
  `avatar` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '文字头像',
  `money` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '0' COMMENT '打赏金额',
  `createTime` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `updateTime` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `id`(`id` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 7 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for favors
-- ----------------------------
DROP TABLE IF EXISTS `favors`;
CREATE TABLE `favors` (
  `favors_id` int NOT NULL AUTO_INCREMENT,
  `role_key` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '绑定的角色',
  `role_str` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '归属角色名称',
  `favors_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL,
  `favors_money` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL,
  `favors_backMoney` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT ' ',
  `favors_timer` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL,
  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL,
  `create_time` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '2024-04-01',
  `update_time` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL,
  PRIMARY KEY (`favors_id`) USING BTREE,
  UNIQUE INDEX `favors_id`(`favors_id` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2322 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for friend_link
-- ----------------------------
DROP TABLE IF EXISTS `friend_link`;
CREATE TABLE `friend_link` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'id',
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '网站名称',
  `url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '网站地址',
  `profile` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '简介',
  `isQQ` int NOT NULL COMMENT '是否是qq获取头像1:是 0:否',
  `logo` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT 'logo地址/qq',
  `status` int NOT NULL COMMENT '是否删除 1:启用 0:禁用',
  `createTime` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `id`(`id` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 11 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for logs
-- ----------------------------
DROP TABLE IF EXISTS `logs`;
CREATE TABLE `logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '登录名',
  `ip` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '登录ip',
  `city` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '登录城市',
  `sheng` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '省',
  `shi` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '市',
  `xian` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '县/区',
  `browser` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '登录浏览器',
  `os` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '登录操作系统',
  `isp` varchar(233) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '网络业务提供商',
  `type` int NOT NULL COMMENT '访问类型：1:博客访问 0/null: 后台登录',
  `create_time` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '登录时间',
  `last_visit_time` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '最后访问时间',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `id`(`id` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2097 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for musics
-- ----------------------------
DROP TABLE IF EXISTS `musics`;
CREATE TABLE `musics` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'id',
  `title` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '歌名',
  `cover` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '封面',
  `cretor` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '上传人',
  `type` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '类型',
  `src` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '地址',
  `artist` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '歌手',
  `create_time` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '创建时间',
  `update_time` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '更新时间',
  `remark` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '备注',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `id`(`id` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 108 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for project_config
-- ----------------------------
DROP TABLE IF EXISTS `project_config`;
CREATE TABLE `project_config` (
  `id` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT 'id',
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '网页标题',
  `assetsPrefix` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '静态资源地址前缀',
  `blogUrl` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT 'BLOG 地址',
  `bsUrl` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '后台管理地址',
  `bsServerUrl` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '后端服务地址',
  `bgImgMaxLen` int NOT NULL COMMENT '背景图片最大长度',
  `domainBeian` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '域名备案号',
  `webBeian` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '网站公安备案号',
  `showEntry` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '是否展示输入入口',
  `appDownload` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '是否展示app下载 ',
  `pageType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT 'more' COMMENT 'blog 分页格式 more:加载更多按钮  page:分页组件',
  `showDonate` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'false' COMMENT '是否开启打赏',
  UNIQUE INDEX `id`(`id` ASC) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for skill
-- ----------------------------
DROP TABLE IF EXISTS `skill`;
CREATE TABLE `skill` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'id',
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '技能名称',
  `level` int NOT NULL COMMENT '技能等级',
  `description` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '技能描述',
  `type` int NOT NULL COMMENT '技能类型',
  `effect` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '技能效果',
  `cost` int NOT NULL COMMENT '技能消耗',
  `duration` int NOT NULL COMMENT '技能持续时间',
  `ranges` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '技能范围',
  `target` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '技能目标',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `id_2`(`id` ASC) USING BTREE,
  INDEX `id`(`id` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 113 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for sys_dict
-- ----------------------------
DROP TABLE IF EXISTS `sys_dict`;
CREATE TABLE `sys_dict` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'id',
  `role_key` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '角色绑定',
  `role_str` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '角色名称',
  `pid` int NOT NULL COMMENT '父id',
  `dictType` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '字典类型',
  `label` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '字典名',
  `value` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '字典值',
  `status` int NOT NULL COMMENT '状态（0:正常 1：停用）',
  `createBy` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '创建者',
  `createTime` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '创建时间',
  `updateTime` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '更新时间',
  `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '备注',
  `sort` int NOT NULL COMMENT '排序',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 60 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for sys_menu
-- ----------------------------
DROP TABLE IF EXISTS `sys_menu`;
CREATE TABLE `sys_menu` (
  `menu_id` bigint NOT NULL AUTO_INCREMENT COMMENT '菜单ID',
  `menu_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '菜单名称',
  `parent_id` bigint NULL DEFAULT 0 COMMENT '父菜单ID',
  `menu_sort` int NULL DEFAULT 0 COMMENT '显示顺序',
  `path` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '路由地址',
  `perms` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '按钮标识',
  `component` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '组件路径',
  `query` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '路由参数',
  `menu_type` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '菜单类型（M目录 C菜单 F按钮）',
  `visible` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '0' COMMENT '菜单状态（1显示 0隐藏）',
  `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '0' COMMENT '菜单状态（1正常 0停用）',
  `icon` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '#' COMMENT '菜单图标',
  `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '创建者',
  `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
  `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '更新者',
  `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
  `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`menu_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2042 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '菜单权限表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for sys_role
-- ----------------------------
DROP TABLE IF EXISTS `sys_role`;
CREATE TABLE `sys_role` (
  `role_id` bigint NOT NULL AUTO_INCREMENT COMMENT '角色ID',
  `role_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '角色名称',
  `role_key` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '角色权限字符串',
  `role_sort` int NOT NULL COMMENT '显示顺序',
  `menu_ids` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '角色关联的菜单',
  `data_scope` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '1' COMMENT '数据范围（1：全部数据权限 2:自定数据权限 3:本部门数据权限 4:本部门及以下数据权限）',
  `menu_check_strictly` tinyint(1) NULL DEFAULT 1 COMMENT '菜单树选择项是否关联显示',
  `dept_check_strictly` tinyint(1) NULL DEFAULT 1 COMMENT '部门树选择项是否关联显示',
  `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '角色状态（0正常 1停用）',
  `del_flag` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '0' COMMENT '删除标志（0代表存在 2代表删除）',
  `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '创建者',
  `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
  `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '更新者',
  `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
  `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`role_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 107 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '角色信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for sys_user
-- ----------------------------
DROP TABLE IF EXISTS `sys_user`;
CREATE TABLE `sys_user` (
  `user_id` bigint NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `dept_id` bigint NULL DEFAULT NULL COMMENT '部门ID',
  `user_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '用户账号',
  `nick_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '用户昵称',
  `user_type` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '00' COMMENT '用户类型（00系统用户）',
  `role` bigint NOT NULL DEFAULT 1 COMMENT '角色ID',
  `role_key` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '角色key',
  `role_str` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '角色名称',
  `ip` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '注册ip',
  `city` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '注册城市',
  `os` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '注册os',
  `browser` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '注册浏览器',
  `login_timer` int NULL DEFAULT 0 COMMENT '密码错误次数 超过5次视为锁定',
  `email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '用户邮箱',
  `phonenumber` varchar(11) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '手机号码',
  `sex` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '0' COMMENT '用户性别（0男 1女 2未知）',
  `avatar` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '头像地址',
  `password` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '密码',
  `status` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '0' COMMENT '帐号状态（0正常 1停用）',
  `fromBy` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '后台' COMMENT '注册于',
  `del_flag` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '0' COMMENT '删除标志（0代表存在 2代表删除）',
  `login_ip` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '最后登录IP',
  `login_date` datetime NULL DEFAULT NULL COMMENT '最后登录时间',
  `create_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '创建者',
  `create_time` datetime NULL DEFAULT NULL COMMENT '创建时间',
  `update_by` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '更新者',
  `update_time` datetime NULL DEFAULT NULL COMMENT '更新时间',
  `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '备注',
  `app_config` varchar(10000) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '{}' COMMENT '项目配置（主题颜色等）',
  PRIMARY KEY (`user_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 164 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '用户信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for sys_user_role
-- ----------------------------
DROP TABLE IF EXISTS `sys_user_role`;
CREATE TABLE `sys_user_role` (
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `role_id` bigint NOT NULL COMMENT '角色ID',
  PRIMARY KEY (`user_id`, `role_id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '用户和角色关联表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for wages
-- ----------------------------
DROP TABLE IF EXISTS `wages`;
CREATE TABLE `wages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `money` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `date` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `pic` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `source` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '收入来源企业',
  `del_flag` int NOT NULL DEFAULT 0 COMMENT '删除标识（1:删除，0:没删除）',
  `create_time` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `remark` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `id`(`id` ASC) USING BTREE,
  INDEX `id_2`(`id` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 59 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for zone
-- ----------------------------
DROP TABLE IF EXISTS `zone`;
CREATE TABLE `zone` (
  `id` int NOT NULL AUTO_INCREMENT,
  `type` int NOT NULL DEFAULT 0 COMMENT '朋友圈/视频 0:朋友圈 1:视频',
  `text` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `imgs` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `createTime` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `updateTime` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `city` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `os` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `browser` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `status` int NOT NULL COMMENT '1:启用 0:禁用',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 26 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci ROW_FORMAT = Dynamic;


-- =====================================================
-- 第二部分：系统初始数据（菜单 / 角色 / 用户）
-- =====================================================

-- ----------------------------
-- Records of sys_menu（已移除「小技巧」2008-2016 和无效菜单 2041）
-- ----------------------------
INSERT INTO `sys_menu` VALUES (1, 'PC端', 0, 1, '', '', NULL, '', 'M', '1', '1', 'icon-PC', 'admin', '2024-03-24 13:35:37', '', NULL, 'pc端目录');
INSERT INTO `sys_menu` VALUES (2, '移动端', 0, 2, '/m', '', NULL, '', 'M', '1', '1', 'icon-huaweishouji', 'admin', '2024-03-24 13:35:37', '', NULL, '移动端菜单目录');
INSERT INTO `sys_menu` VALUES (2000, '人情来往', 1, 2, '/favors', '', '/favors/index', '', 'C', '1', '1', 'icon-renqing', '', '2024-07-07 17:19:56', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2002, '系统管理', 1, 11, '/system', '', '/system/index', '', 'M', '1', '1', 'icon-shezhi', '', '2024-06-17 10:37:09', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2003, '用户管理', 2002, 1, '/system/user', '', '/system/user/index', '', 'C', '1', '1', 'icon-yonghu', '', '2024-05-31 17:16:51', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2004, '菜单管理', 2002, 3, '/system/menu', '', '/system/menu/index', '', 'C', '1', '1', 'icon-caidan1', '', '2024-06-04 09:29:46', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2005, '首页（统计）', 1, 1, '/index', '', '/baseView/home/index', '', 'C', '1', '1', 'icon-echarts-bar', '', '2025-05-16 17:07:03', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2006, '角色管理', 2002, 2, '/system/role', '', '/system/role/index', '', 'C', '1', '1', 'icon-usersss', '', '2024-06-17 11:25:04', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2007, '字典管理', 2002, 0, '/system/dict', '', '/system/dict/index', '', 'C', '1', '1', 'icon-shujuzidian', '', '2024-06-17 11:24:57', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2017, '收入记录', 1, 3, '/wages', '', '/wages/index', '', 'C', '1', '1', 'icon-qitashouru', '', '2024-06-18 00:04:07', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2018, '导入/导出', 1, 5, '/import-export', '', '/importExport/index', '', 'C', '1', '1', 'icon-shujudaoru', '', '2024-11-11 19:52:24', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2019, '系统日志', 1, 12, '/logs', '', '/logs/index', '', 'M', '1', '1', 'icon-denglurizhi', '', '2024-08-31 18:00:58', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2020, '音乐管理', 1, 4, '/music', '', '/music/index', '', 'C', '1', '1', 'icon-a-Sheetmusic', '', '2024-07-21 00:09:30', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2021, 'BLOG管理', 1, 4, '/blog', '', '/blog/index', '', 'C', '1', '1', 'icon-boke', '', '2024-08-31 18:13:28', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2022, '文章编写', 2024, 2, '/blog/article/write', '', '/blog/article/write/index', '', 'C', '0', '1', 'icon-bianji', '', '2024-08-18 16:28:18', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2023, '文章列表', 2024, 1, '/blog/article/list', '', '/blog/article/list/index', '', 'C', '1', '1', 'icon-liebiao', '', '2024-08-18 16:30:38', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2024, '文章管理', 2021, 1, '/blog/article', '', '/blog/article/index', '', 'M', '1', '1', 'icon-fuwenbenkuang', '', '2024-08-18 16:30:22', '', NULL, '');

INSERT INTO `sys_menu` VALUES (2025, '随笔', 2021, 2, '/blog/zone', '', '/blog/zone/index', '', 'C', '1', '1', 'icon-iconfontzhizuobiaozhunbduan36', '', '2024-10-10 09:48:10', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2026, '友情链接', 2021, 3, '/blog/friend-link', '', '/blog/friendLink/index', '', 'M', '1', '1', 'icon-guanyu1', '', '2024-08-20 15:04:01', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2027, '留言板管理', 2021, 4, '/blog/msg-board', '', '/blog/msgBoard/index', '', 'M', '1', '1', 'icon-liuyanban-xian', '', '2024-08-20 15:03:40', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2028, '登录日志', 2019, 1, '/logs/login', '', '/logs/login/index', '', 'C', '1', '1', 'icon-usersss', '', '2024-08-31 18:05:55', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2029, 'BLOG访问日志', 2019, 2, '/logs/blog-visit', '', '/logs/blogVisit/index', '', 'C', '1', '1', 'icon-boke', '', '2024-08-31 18:06:06', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2030, '评论管理', 2021, 5, '/blog/comment', '', '/blog/comment/index', '', 'C', '1', '1', 'icon-liebiao', '', '2024-08-31 19:17:15', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2031, '视频管理', 2021, 2, '/blog/video', '', '/blog/video/index', '', 'M', '1', '1', 'icon-shipin', '', '2024-09-19 11:05:51', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2032, '项目配置', 2021, 0, '/blog/config', '', '/blog/config/index', '', 'C', '1', '1', 'icon-wxbgongju', '', '2024-12-23 09:43:21', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2033, '打赏用户', 2021, 6, '/blog/donate', '', '/blog/donate/index', '', 'C', '1', '1', 'icon-yonghu', '', '2025-01-13 10:37:58', '', NULL, '');
INSERT INTO `sys_menu` VALUES (2039, '导入/模版下载', 2000, 3, '', 'favors:import', '', '', 'F', '1', '1', '', '', '2025-01-18 18:00:31', '', NULL, '');

-- ----------------------------
-- Records of sys_role（含访客角色修复）
-- ----------------------------
INSERT INTO `sys_role` VALUES (1, '超级管理员', 'admin', 1, '', '1', 1, '1', '0', '0', 'admin', '2024-03-24 13:35:37', '', NULL, '超级管理员');
INSERT INTO `sys_role` VALUES (2, '普通用户', 'common', 2, '1,2005,2000,2007', '2', 1, '1', '0', '0', 'admin', '2024-03-24 13:35:37', '', '2025-05-16 16:44:45', '普通角色');
INSERT INTO `sys_role` VALUES (103, '无权限', 'empty', 3, '', '1', 1, '1', '0', '0', '', '2024-05-30 22:04:44', '', '2024-05-31 17:38:06', '无权限角色');
INSERT INTO `sys_role` VALUES (105, '访客', 'visitor', 4, '', '1', 1, '1', '0', '0', '', '2024-11-11 15:11:36', '', NULL, '访客角色');

-- ----------------------------
-- Records of sys_user
-- ----------------------------
INSERT INTO `sys_user` VALUES (1, 103, 'admin', '超管', '00', 1, 'admin', '超级管理员', NULL, NULL, NULL, NULL, 3, 'admin@163.com', '15888888888', '1', '/imgs/avatars/avatar_20240620112452.png', 'SDQLQyAxmysymUSPBKKn1JPj2xO4+k739E2JtMVK4ZVZyxnWvT1E+4wBvSdKjE21wnDjum7bojNOe6gdMXGOPQ==', '0', '后台', '0', '127.0.0.1', '2024-03-24 13:35:37', 'admin', '2024-03-24 13:35:37', '', '2025-05-28 15:19:55', '管理员', '{"dialogOrDrawer":"drawer","themeColor":"#01BDF1","isCrumb":false,"isFooter":false,"isShowLayoutTime":true}');
INSERT INTO `sys_user` VALUES (2, NULL, 'visitor', 'visitor', '00', 105, 'visitor', '访客', NULL, NULL, NULL, NULL, 0, 'visitor@163.com', '15666666666', '1', '/imgs/avatars/avatars_20241203100233.png', 'AieTp3iLAfAt3xuy5xhnZzGUt2REsKgzH3ru5ICMzfYDH7BZrJ3MjLfFmCELYn/p7f59dBHfTtIRk4g5/3jL8Q==', '0', '后台', '0', '', NULL, '', '2024-11-11 15:11:36', '', '2025-06-08 22:01:46', NULL, '');
INSERT INTO `sys_user` VALUES (162, NULL, '123', '123', '00', 105, 'visitor', '访客', NULL, NULL, NULL, NULL, 0, '', '', '1', '', 'lsZ7/1M/1nNXD81YeIt1Bv6KD96rKFqd+zB2rP0paqm4/6NQrAJDgtcdW92NU9YlylQuZxlcWxUn7VZGPgvMjA==', '0', '后台', '0', '', NULL, '', '2026-02-27 17:43:47', '', NULL, NULL, '{}');
INSERT INTO `sys_user` VALUES (163, NULL, '1232', '1232', '00', 105, 'visitor', '访客', NULL, NULL, NULL, NULL, 0, '', '', '1', '', 'k61+dCY6IineJA72M9PZTPMoI4bvKLdTfM3FX9R1Aw2UcqTAtC+OCS8GThVjoR8dUuII/rUD+ydNNS/geCzPFQ==', '0', '后台', '0', '', NULL, '', '2026-02-27 17:58:02', '', NULL, NULL, '{}');

-- ----------------------------
-- Records of sys_user_role
-- ----------------------------
INSERT INTO `sys_user_role` VALUES (1, 1);
INSERT INTO `sys_user_role` VALUES (2, 105);
INSERT INTO `sys_user_role` VALUES (162, 105);
INSERT INTO `sys_user_role` VALUES (163, 105);


-- =====================================================
-- 第三部分：文章数据（6 篇示例文章）
-- =====================================================

DELETE FROM article;
ALTER TABLE article AUTO_INCREMENT = 1;

-- 文章1: Vue 3 组合式 API 完全指南：从入门到精通
INSERT INTO article (`title`, `subTitle`, `cover`, `type`, `labels`, `content`, `readCount`, `shareCount`, `delFlag`, `status`, `isPreview`, `game`, `createTime`, `updateTime`) VALUES (
  'Vue 3 组合式 API 完全指南：从入门到精通',
  '深入理解 Vue 3 Composition API 的核心概念',
  'https://picsum.photos/seed/vue3guide/800/450',
  1,
  'Vue,JavaScript,前端框架',
  '%3Cp%20style%3D%22font-size%3A18px%3Bcolor%3A%232563eb%3Bfont-weight%3Abold%3Btext-align%3Acenter%3Bmargin-bottom%3A30px%3B%22%3E%F0%9F%9A%80%20Vue%203%20%E7%BB%84%E5%90%88%E5%BC%8F%20API%20%E5%AE%8C%E5%85%A8%E6%8C%87%E5%8D%97%3C%2Fp%3E%0A%3Ch2%20style%3D%22color%3A%231e40af%3Bborder-left%3A4px%20solid%20%233b82f6%3Bpadding-left%3A12px%3Bmargin-top%3A35px%3B%22%3E%E4%B8%80%E3%80%81%E4%B8%BA%E4%BB%80%E4%B9%88%E9%80%89%E6%8B%A9%E7%BB%84%E5%90%88%E5%BC%8F%20API%EF%BC%9F%3C%2Fh2%3E%0A%3Cp%3EVue%203%20%E7%9A%84%E7%BB%84%E5%90%88%E5%BC%8F%20API%EF%BC%88Composition%20API%EF%BC%89%E4%BB%A3%E8%A1%A8%E4%BA%86%20Vue%20%E6%A1%86%E6%9E%B6%E5%9C%A8%E8%AE%BE%E8%AE%A1%E7%90%86%E5%BF%B5%E4%B8%8A%E7%9A%84%E9%87%8D%E5%A4%A7%E9%9D%A9%E6%96%B0%E3%80%82%E4%B8%8E%E4%BC%A0%E7%BB%9F%E7%9A%84%E9%80%89%E9%A1%B9%E5%BC%8F%20API%20%E7%9B%B8%E6%AF%94%EF%BC%8C%E5%AE%83%E6%8F%90%E4%BE%9B%E4%BA%86%E6%9B%B4%E5%A5%BD%E7%9A%84%E4%BB%A3%E7%A0%81%E7%BB%84%E7%BB%87%E6%96%B9%E5%BC%8F%E3%80%81%E6%9B%B4%E5%BC%BA%E7%9A%84%E7%B1%BB%E5%9E%8B%E6%8E%A8%E6%96%AD%E6%94%AF%E6%8C%81%EF%BC%8C%E4%BB%A5%E5%8F%8A%E6%9B%B4%E7%81%B5%E6%B4%BB%E7%9A%84%E9%80%BB%E8%BE%91%E5%A4%8D%E7%94%A8%E8%83%BD%E5%8A%9B%E3%80%82%3C%2Fp%3E%0A%3Cdiv%20style%3D%22background%3A%23f0f9ff%3Bborder%3A1px%20solid%20%23bae6fd%3Bborder-radius%3A8px%3Bpadding%3A16px%3Bmargin%3A20px%200%3B%22%3E%0A%3Cstrong%3E%F0%9F%92%A1%20%E6%A0%B8%E5%BF%83%E4%BC%98%E5%8A%BF%EF%BC%9A%3C%2Fstrong%3E%3Cbr%2F%3E%0A%E2%9C%85%20%E6%9B%B4%E5%A5%BD%E7%9A%84%E9%80%BB%E8%BE%91%E5%A4%8D%E7%94%A8%20%E2%80%94%E2%80%94%20%E9%80%9A%E8%BF%87%E8%87%AA%E5%AE%9A%E4%B9%89%20Hook%20%E5%AE%9E%E7%8E%B0%E5%8A%9F%E8%83%BD%E6%8A%BD%E5%8F%96%3Cbr%2F%3E%0A%E2%9C%85%20%E6%9B%B4%E7%81%B5%E6%B4%BB%E7%9A%84%E4%BB%A3%E7%A0%81%E7%BB%84%E7%BB%87%20%E2%80%94%E2%80%94%20%E7%9B%B8%E5%85%B3%E4%BB%A3%E7%A0%81%E5%8F%AF%E4%BB%A5%E6%94%BE%E5%9C%A8%E4%B8%80%E8%B5%B7%3Cbr%2F%3E%0A%E2%9C%85%20%E6%9B%B4%E5%A5%BD%E7%9A%84%20TypeScript%20%E6%94%AF%E6%8C%81%20%E2%80%94%E2%80%94%20%E7%B1%BB%E5%9E%8B%E6%8E%A8%E6%96%AD%E6%9B%B4%E5%8A%A0%E7%B2%BE%E5%87%86%3Cbr%2F%3E%0A%E2%9C%85%20%E6%9B%B4%E5%B0%8F%E7%9A%84%E7%94%9F%E4%BA%A7%E5%8C%85%E4%BD%93%E7%A7%AF%20%E2%80%94%E2%80%94%20Tree-shaking%20%E5%8F%8B%E5%A5%BD%3Cbr%2F%3E%0A%3C%2Fdiv%3E%0A%0A%3Ch2%20style%3D%22color%3A%231e40af%3Bborder-left%3A4px%20solid%20%233b82f6%3Bpadding-left%3A12px%3Bmargin-top%3A35px%3B%22%3E%E4%BA%8C%E3%80%81%E6%A0%B8%E5%BF%93%E5%93%8D%E5%BA%94%E5%BC%8F%20API%20%E8%AF%A6%E8%A7%A3%3C%2Fh2%3E%0A%3Ch3%20style%3D%22color%3A%233b82f6%3B%22%3E2.1%20ref()%20%E2%80%94%E2%80%94%20%E5%9F%BA%E7%A1%80%E7%B1%BB%E5%9E%8B%E7%9A%84%E5%93%8D%E5%BA%94%E5%BC%8F%E5%8C%85%E8%A3%85%3C%2Fh3%3E%0A%3Cp%3E%3Ccode%3Eref()%3C%2Fcode%3E%20%E6%98%AF%E6%9C%80%E5%9F%BA%E7%A1%80%E7%9A%84%E5%93%8D%E5%BA%94%E5%BC%8F%20API%EF%BC%8C%E7%94%A8%E4%BA%8E%E5%B0%86%E5%9F%BA%E6%9C%AC%E6%95%B0%E6%8D%AE%E7%B1%BB%E5%9E%8B%E8%BD%AC%E6%8D%A2%E4%B8%BA%E5%93%8D%E5%BA%94%E5%BC%8F%E5%AF%B9%E8%B1%A1%E3%80%82%E5%9C%A8%E6%A8%A1%E6%9D%BF%E4%B8%AD%E4%BD%BF%E7%94%A8%E6%97%B6%E4%BC%9A%E8%87%AA%E5%8A%A8%E8%A7%A3%E5%8C%85%EF%BC%8C%E4%BD%86%E5%9C%A8%20JS%20%E4%B8%AD%E8%AE%BF%E9%97%AE%E5%80%BC%E9%9C%80%E8%A6%81%E9%80%9A%E8%BF%87%20%3Ccode%3E.value%3C%2Fcode%3E%E3%80%82%3C%2Fp%3E%0A%3Cpre%20style%3D%22background%3A%231e293b%3Bcolor%3A%23e2e8f0%3Bborder-radius%3A8px%3Bpadding%3A16px%3Boverflow-x%3Aauto%3Bfont-size%3A14px%3Bline-height%3A1.6%3B%22%3E%3Ccode%3E%3Cspan%20style%3D%22color%3A%23f472b6%22%3Eimport%3C%2Fspan%3E%20%7B%20ref%20%7D%20%3Cspan%20style%3D%22color%3A%23f472b6%22%3Efrom%3C%2Fspan%3E%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E\'vue\'%3C%2Fspan%3E%0A%0A%3Cspan%20style%3D%22color%3A%2364748b%22%3E%2F%2F%20%E5%AE%9A%E4%B9%89%E5%93%8D%E5%BA%94%E5%BC%8F%E5%8F%98%E9%87%8F%3C%2Fspan%3E%0A%3Cspan%20style%3D%22color%3A%23f472b6%22%3Econst%3C%2Fspan%3E%20%3Cspan%20style%3D%22color%3A%237dd3fc%22%3Ecount%3C%2Fspan%3E%20%3D%20%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Eref%3C%2Fspan%3E(%3Cspan%20style%3D%22color%3A%2334d399%22%3E0%3C%2Fspan%3E)%0A%3Cspan%20style%3D%22color%3A%23f472b6%22%3Econst%3C%2Fspan%3E%20%3Cspan%20style%3D%22color%3A%237dd3fc%22%3Emessage%3C%2Fspan%3E%20%3D%20%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Eref%3C%2Fspan%3E(%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E\'Hello%20Vue%203!\'%3C%2Fspan%3E)%0A%3Cspan%20style%3D%22color%3A%23f472b6%22%3Econst%3C%2Fspan%3E%20%3Cspan%20style%3D%22color%3A%237dd3fc%22%3EuserInfo%3C%2Fspan%3E%20%3D%20%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Eref%3C%2Fspan%3E(%7B%20name%3A%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'%E5%BC%A0%E4%B8%89'%3C%2Fspan%3E%2C%20age%3A%20%3Cspan%20style%3D%22color%3A%2334d399%22%3E25%3C%2Fspan%3E%20%7D)%0A%0A%3Cspan%20style%3D%22color%3A%2364748b%22%3E%2F%2F%20%E4%BF%AE%E6%94%B9%E5%80%BC%3C%2Fspan%3E%0Acount.%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Evalue%3C%2Fspan%3E%2B%2B%0Aconsole.%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Elog%3C%2Fspan%3E(message.%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Evalue%3C%2Fspan%3E)%20%20%3Cspan%20style%3D%22color%3A%2364748b%22%3E%2F%2F%20%E9%9C%80%E8%A6%81%E9%80%9A%E8%BF%87%20.value%20%E8%AE%BF%E9%97%AE%3C%2Fspan%3E%3C%2Fcode%3E%3C%2Fpre%3E%0A%0A%3Ch3%20style%3D%22color%3A%233b82f6%3B%22%3E2.2%20reactive()%20%E2%80%94%E2%80%94%20%E5%AF%B9%E8%B1%A1%E7%9A%84%E6%B7%B1%E5%B1%82%E5%93%8D%E5%BA%94%E5%BC%8F%3C%2Fh3%3E%0A%3Cp%3E%3Ccode%3Ereactive()%3C%2Fcode%3E%20%E8%BF%94%E5%9B%9E%E4%B8%80%E4%B8%AA%E5%AF%B9%E8%B1%A1%E7%9A%84%E6%B7%B1%E5%B1%82%E5%93%8D%E5%BA%94%E5%BC%8F%E4%BB%A3%E7%90%86%EF%BC%8C%E9%80%82%E5%90%88%E7%94%A8%E4%BA%8E%E5%A4%8D%E6%9D%82%E5%AF%B9%E8%B1%A1%E3%80%82%E4%B8%8E%20%3Ccode%3Eref()%3C%2Fcode%3E%20%E4%B8%8D%E5%90%8C%EF%BC%8C%E5%AE%83%E4%B8%8D%E9%9C%80%E8%A6%81%E4%BD%BF%E7%94%A8%20%3Ccode%3E.value%3C%2Fcode%3E%20%E6%9D%A5%E8%AE%BF%E9%97%AE%E6%88%96%E4%BF%AE%E6%94%B9%E5%B1%9E%E6%80%A7%E3%80%82%3C%2Fp%3E%0A%3Cpre%20style%3D%22background%3A%231e293b%3Bcolor%3A%23e2e8f0%3Bborder-radius%3A8px%3Bpadding%3A16px%3Boverflow-x%3Aauto%3Bfont-size%3A14px%3Bline-height%3A1.6%3B%22%3E%3Ccode%3E%3Cspan%20style%3D%22color%3A%23f472b6%22%3Eimport%3C%2Fspan%3E%20%7B%20reactive%20%7D%20%3Cspan%20style%3D%22color%3A%23f472b6%22%3Efrom%3C%2Fspan%3E%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E\'vue\'%3C%2Fspan%3E%0A%0A%3Cspan%20style%3D%22color%3A%23f472b6%22%3Econst%3C%2Fspan%3E%20%3Cspan%20style%3D%22color%3A%237dd3fc%22%3Estate%3C%2Fspan%3E%20%3D%20%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Ereactive%3C%2Fspan%3E(%7B%0A%20%20user%3A%20%7B%0A%20%20%20%20name%3A%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'%E6%9D%8E%E5%9B%9B'%3C%2Fspan%3E%2C%0A%20%20%20%20hobbies%3A%20%5B%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'%E7%BC%96%E7%A8%8B'%3C%2Fspan%3E%2C%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'%E9%98%85%E8%AF%BB'%3C%2Fspan%3E%2C%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'%E8%BF%90%E5%8A%A8'%3C%2Fspan%3E%5D%0A%20%20%7D%2C%0A%20%20settings%3A%20%7B%0A%20%20%20%20theme%3A%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'dark'%3C%2Fspan%3E%2C%0A%20%20%20%20language%3A%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'zh-CN'%3C%2Fspan%3E%0A%20%20%7D%0A%7D)%0A%0Astate.user.name%20%3D%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'%E7%8E%8B%E4%BA%94'%3C%2Fspan%3E%3C%2Fcode%3E%3C%2Fpre%3E%0A%0A%3Ch3%20style%3D%22color%3A%233b82f6%3B%22%3E2.3%20computed()%20%E2%80%94%E2%80%94%20%E8%AE%A1%E7%AE%97%E5%B1%9E%E6%80%A7%E7%9A%84%E6%96%B0%E5%86%99%E6%B3%95%3C%2Fh3%3E%0A%3Cpre%20style%3D%22background%3A%231e293b%3Bcolor%3A%23e2e8f0%3Bborder-radius%3A8px%3Bpadding%3A16px%3Boverflow-x%3Aauto%3Bfont-size%3A14px%3Bline-height%3A1.6%3B%22%3E%3Ccode%3E%3Cspan%20style%3D%22color%3A%23f472b6%22%3Eimport%3C%2Fspan%3E%20%7B%20ref%2C%20computed%20%7D%20%3Cspan%20style%3D%22color%3A%23f472b6%22%3Efrom%3C%2Fspan%3E%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'vue'%3C%2Fspan%3E%0A%0A%3Cspan%20style%3D%22color%3A%23f472b6%22%3Econst%3C%2Fspan%3E%20%3Cspan%20style%3D%22color%3A%237dd3fc%22%3EfirstName%3C%2Fspan%3E%20%3D%20%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Eref%3C%2Fspan%3E(%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'%E5%B0%8F%E6%98%8E'%3C%2Fspan%3E)%0A%3Cspan%20style%3D%22color%3A%23f472b6%22%3Econst%3C%2Fspan%3E%20%3Cspan%20style%3D%22color%3A%237dd3fc%22%3EfullName%3C%2Fspan%3E%20%3D%20%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Ecomputed%3C%2Fspan%3E(()%20%3D%3E%20firstName.%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Evalue%3C%2Fspan%3E%20%2B%20%3Cspan%20style%3D%22color%3A%23a5f3fc%22%3E'%20'%3C%2Fspan%3E%20%2B%20lastName.%3Cspan%20style%3D%22color%3A%23fbbf24%22%3Evalue%3C%2Fspan%3E)%3C%2Fcode%3E%3C%2Fpre%3E%0A%0A%3Ch2%20style%3D%22color%3A%231e40af%3Bborder-left%3A4px%20solid%20%233b82f6%3Bpadding-left%3A12px%3Bmargin-top%3A35px%3B%22%3E%E4%B8%89%E3%80%81%E6%80%BB%E7%BB%93%E4%B8%8E%E6%9C%80%E4%BD%B3%E5%AE%9E%E8%B7%B5%3C%2Fh2%3E%0A%3Ctable%20style%3D%22width%3A100%25%3Bborder-collapse%3Acollapse%3Bmargin%3A20px%200%3B%22%3E%0A%3Ctr%20style%3D%22background%3A%23eff6ff%3B%22%3E%3Cth%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23bfdbfe%3Btext-align%3Aleft%3Bcolor%3A%231e40af%3B%22%3E%E5%9C%BA%E6%99%AF%3C%2Fth%3E%3Cth%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23bfdbfe%3Btext-align%3Aleft%3Bcolor%3A%231e40af%3B%22%3E%E6%8E%A8%E8%8D%90%20API%3C%2Fth%3E%3Cth%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23bfdbfe%3Btext-align%3Aleft%3Bcolor%3A%231e40af%3B%22%3E%E5%8E%9F%E5%9B%A0%3C%2Fth%3E%3C%2Ftr%3E%0A%3Ctr%3E%3Ctd%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23e5e7eb%3B%22%3E%E5%9F%BA%E6%9C%AC%E7%B1%BB%E5%9E%8B%3C%2Ftd%3E%3Ctd%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23e5e7eb%3B%22%3E%3Ccode%3Eref()%3C%2Fcode%3E%3C%2Ftd%3E%3Ctd%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23e5e7eb%3B%22%3E%E6%A8%A1%E6%9D%BF%E4%B8%AD%E8%87%AA%E5%8A%A8%E8%A7%A3%E5%8C%85%3C%2Ftd%3E%3C%2Ftr%3E%0A%3Ctr%20style%3D%22background%3A%23f9fafb%3B%22%3E%3Ctd%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23e5e7eb%3B%22%3E%E5%A4%8D%E6%9D%82%E5%AF%B9%E8%B1%A1%3C%2Ftd%3E%3Ctd%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23e5e7eb%3B%22%3E%3Ccode%3Ereactive()%3C%2Fcode%3E%3C%2Ftd%3E%3Ctd%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23e5e7eb%3B%22%3E%E6%97%A0%E9%9C%80%20.value%3C%2Ftd%3E%3C%2Ftr%3E%0A%3Ctr%3E%3Ctd%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23e5e7eb%3B%22%3E%E6%B4%BE%E7%94%9F%E7%8A%B6%E6%80%81%3C%2Ftd%3E%3Ctd%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23e5e7eb%3B%22%3E%3Ccode%3Ecomputed()%3C%2Fcode%3E%3C%2Ftd%3E%3Ctd%20style%3D%22padding%3A10px%3Bborder%3A1px%20solid%20%23e5e7eb%3B%22%3E%E8%87%AA%E5%8A%A8%E7%BC%93%E5%AD%98%3C%2Ftd%3E%3C%2Ftr%3E%0A%3C%2Ftable%3E%0A%0A%3Cdiv%20style%3D%22background%3Alinear-gradient(135deg%2C%23667eea%2C%23764ba2)%3Bcolor%3Awhite%3Bborder-radius%3A12px%3Bpadding%3A24px%3Bmargin-top%3A30px%3Btext-align%3Acenter%3B%22%3E%0A%3Cp%20style%3D%22font-size%3A20px%3Bfont-weight%3Abold%3Bmargin%3A0%200%2010px%200%3B%22%3E%F0%9F%8E%AF%20%E6%8E%8C%E6%8F%A1%E4%BA%86%E8%BF%99%E4%BA%9B%E6%A0%B8%E5%BF%83%20API%EF%BC%8C%E4%BD%A0%E5%B0%B1%E8%83%BD%E9%A9%BE%E9%A9%AD%E4%BB%BB%E4%BD%95%20Vue%203%20%E9%A1%B9%E7%9B%AE%EF%BC%81%3C%2Fp%3E%0A%3Cp%20style%3D%22margin%3A0%3Bopacity%3A0.9%3B%22%3E%E5%A4%9A%E5%8A%A8%E6%89%8B%E5%AE%9E%E8%B7%B5%EF%BC%8C%E5%9C%A8%E5%AE%9E%E8%B7%B5%E4%B8%AD%E5%8A%A0%E6%B7%B1%E7%90%86%E8%A7%A3%E6%89%8D%E6%98%AF%E5%AD%A6%E4%B9%A0%E7%9A%84%E6%9C%80%E4%BD%B3%E8%B7%AF%E5%BE%84%3C%2Fp%3E%0A%3C%2Fdiv%3E',
  1286, 51, 0, 1, 0, 0,
  '2026-01-15 10:30:00',
  '2026-01-15 10:30:00'
);

-- 文章2: Node.js 高性能后端架构设计：从零搭建企业级服务
INSERT INTO article (`title`, `subTitle`, `cover`, `type`, `labels`, `content`, `readCount`, `shareCount`, `delFlag`, `status`, `isPreview`, `game`, `createTime`, `updateTime`) VALUES (
  'Node.js 高性能后端架构设计：从零搭建企业级服务',
  '全面讲解如何使用 Node.js + Express/Koa 构建高性能后端服务',
  'https://picsum.photos/seed/nodejsarch/800/450',
  2,
  'Node.js,后端开发,数据库',
  '%3Cp%20style%3D%22font-size%3A18px%3Bcolor%3A%23059669%3Bfont-weight%3Abold%3Btext-align%3Acenter%3Bmargin-bottom%3A30px%3B%22%3E%E2%9A%A1%20Node.js%20%E9%AB%98%E6%80%A7%E8%83%BD%E5%90%8E%E7%AB%AF%E6%9E%B6%E6%9E%84%E8%AE%BE%E8%AE%A1%3C%2Fp%3E%0A%3Ch2%20style%3D%22color%3A%23047857%3Bborder-left%3A4px%20solid%20%2310b981%3Bpadding-left%3A12px%3Bmargin-top%3A35px%3B%22%3E%E4%B8%80%E3%80%81%E9%A1%B9%E7%9B%AE%E7%BB%93%E6%9E%84%E8%A7%84%E8%8C%83%3C%2Fh2%3E%0A%3Cp%3E%E4%B8%80%E4%B8%AA%E5%A5%BD%E7%9A%84%E9%A1%B9%E7%9B%AE%E7%BB%93%E6%9E%84%E6%98%AF%E5%8F%AF%E7%BB%B4%E6%8A%A4%E6%80%A7%E7%9A%84%E5%9F%BA%E7%A1%80%E3%80%82%E4%BB%A5%E4%B8%8B%E6%98%AF%E6%8E%A8%E8%8D%90%E7%9A%84%E4%BC%81%E4%B8%9A%E7%BA%A7%20Node.js%20%E9%A1%B9%E7%9B%AE%E7%9B%AE%E5%BD%95%E7%BB%93%E6%9E%84%EF%BC%9A%3C%2Fp%3E%0A%3Cpre%20style%3D%22background%3A%231e293b%3Bcolor%3A%23e2e8f0%3Bborder-radius%3A8px%3Bpadding%3A16px%3Boverflow-x%3Aauto%3Bfont-size%3A14px%3Bline-height%3A1.6%3B%22%3E%3Ccode%3Eproject-root%2F%0A%E2%94%9C%E2%94%80%E2%94%80%20src%2F%0A%E2%94%82%20%20%20%E2%94%9C%E2%94%80%E2%94%80%20controllers%2F%20%20%20%20%20%3Cspan%20style%3D%22color%3A%2364748b%22%3E%23%20%E6%8E%A7%E5%88%B6%E5%99%A8%E5%B1%82%3C%2Fspan%3E%0A%E2%94%82%20%20%20%E2%94%9C%E2%94%80%E2%94%80%20services%2F%20%20%20%20%20%20%20%20%3Cspan%20style%3D%22color%3A%2364748b%22%3E%23%20%E6%9C%8D%E5%8A%A1%E5%B1%82%3C%2Fspan%3E%0A%E2%94%82%20%20%20%E2%94%9C%E2%94%80%E2%94%80%20routes%2F%20%20%20%20%20%20%20%20%20%20%3Cspan%20style%3D%22color%3A%2364748b%22%3E%23%20%E8%B7%AF%E7%94%B1%E5%B1%82%3C%2Fspan%3E%0A%E2%94%82%20%20%20%E2%94%9C%E2%94%80%E2%94%80%20middleware%2F%20%20%20%20%20%20%20%3Cspan%20style%3D%22color%3A%2364748b%22%3E%23%20%E4%B8%AD%E9%97%B4%E4%BB%B6%3C%2Fspan%3E%0A%E2%94%82%20%20%20%E2%94%9C%E2%94%80%E2%94%80%20models%2F%20%20%20%20%20%20%20%20%20%20%3Cspan%20style%3D%22color%3A%2364748b%22%3E%23%20%E6%95%B0%E6%8D%AE%E6%A8%A1%E5%9E%8B%3C%2Fspan%3E%0A%E2%94%82%20%20%20%E2%94%94%E2%94%80%E2%94%80%20app.js%20%20%20%20%20%20%20%20%20%20%20%3Cspan%20style%3D%22color%3A%2364748b%22%3E%23%20%E5%BA%94%E7%94%A8%E5%85%A5%E5%8F%A3%3C%2Fspan%3E%0A%E2%94%9C%E2%94%80%E2%94%80%20tests%2F%0A%E2%94%94%E2%94%80%E2%94%80%20package.json%3C%2Fcode%3E%3C%2Fpre%3E%0A%0A%3Cdiv%20style%3D%22background%3Alinear-gradient(135deg%2C%2311998a%2C%2338ef7d)%3Bcolor%3Awhite%3Bborder-radius%3A12px%3Bpadding%3A24px%3Bmargin-top%3A30px%3Btext-align%3Acenter%3B%22%3E%0A%3Cp%20style%3D%22font-size%3A20px%3Bfont-weight%3Abold%3Bmargin%3A0%200%2010px%200%3B%22%3E%F0%9F%92%A1%20%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96%E6%98%AF%E4%B8%80%E4%B8%AA%E6%8C%81%E7%BB%AD%E7%9A%84%E8%BF%87%E7%A8%8B%3C%2Fp%3E%0A%3Cp%20style%3D%22margin%3A0%3Bopacity%3A0.9%3B%22%3E%E5%85%88%E7%A1%AE%E4%BF%9D%E5%8A%9F%E8%83%BD%E6%AD%A3%E7%A1%AE%EF%BC%8C%E5%86%8D%E9%80%9A%E8%BF%87%E7%9B%91%E6%8E%A7%E5%8F%91%E7%8E%B0%E7%93%B6%E9%A2%88%3C%2Fp%3E%0A%3C%2Fdiv%3E',
  956, 38, 0, 1, 0, 0,
  '2026-02-03 14:20:00',
  '2026-02-03 14:20:00'
);

-- 文章3: CSS 布局大揭秘：Flexbox 与 Grid 完全征服指南
INSERT INTO article (`title`, `subTitle`, `cover`, `type`, `labels`, `content`, `readCount`, `shareCount`, `delFlag`, `status`, `isPreview`, `game`, `createTime`, `updateTime`) VALUES (
  'CSS 布局大揭秘：Flexbox 与 Grid 完全征服指南',
  '一文彻底搞懂 CSS Flexbox 弹性盒布局和 Grid 网格布局的所有属性和用法',
  'https://picsum.photos/seed/csslayout/800/450',
  1,
  'CSS,HTML,前端',
  '%3Cp%20style%3D%22font-size%3A18px%3Bcolor%3A%23dc2626%3Bfont-weight%3Abold%3Btext-align%3Acenter%3Bmargin-bottom%3A30px%3B%22%3E%F0%9F%8E%A8%20CSS%20%E5%B8%83%E5%B1%80%E5%AE%8C%E5%85%A8%E6%8C%87%E5%8D%97%3C%2Fp%3E%0A%3Cdiv%20style%3D%22display%3Aflex%3Bgap%3A16px%3Bmargin%3A20px%200%3Bflex-wrap%3Awrap%3B%22%3E%0A%3Cdiv%20style%3D%22flex%3A1%3Bmin-width%3A200px%3Bbackground%3A%23fef2f2%3Bborder%3A1px%20solid%20%23fecaca%3Bborder-radius%3A10px%3Bpadding%3A18px%3B%22%3E%0A%3Ch4%20style%3D%22margin%3A0%200%2010px%200%3Bcolor%3A%23dc2626%3B%22%3E%F0%9F%93%90%20Flexbox%3C%2Fh4%3E%0A%3Cp%20style%3D%22margin%3A0%3Bfont-size%3A13px%3Bcolor%3A%236b7280%3Bline-height%3A1.8%3B%22%3E%E4%B8%80%E7%BB%B4%E5%B8%83%E5%B1%80%E7%A5%9E%E5%99%A8%3Cbr%2F%3E%E9%80%82%E5%90%88%E5%AF%BC%E8%88%AA%E6%A0%8F%E3%80%81%E5%8D%A1%E7%89%87%E6%8E%92%E5%88%97%3Cbr%2F%3E%E4%B8%BB%E8%BD%B4%2B%E4%BA%A4%E5%8F%89%E8%BD%B4%E6%A6%82%E5%BF%B5%3C%2Fp%3E%0A%3C%2Fdiv%3E%0A%3Cdiv%20style%3D%22flex%3A1%3Bmin-width%3A200px%3Bbackground%3A%23f0fdf4%3Bborder%3A1px%20solid%20%23bbf7d0%3Bborder-radius%3A10px%3Bpadding%3A18px%3B%22%3E%0A%3Ch4%20style%3D%22margin%3A0%200%2010px%200%3Bcolor%3A%2316a34a%3B%22%3E%F0%9F%94%B2%20CSS%20Grid%3C%2Fh4%3E%0A%3Cp%20style%3D%22margin%3A0%3Bfont-size%3A13px%3Bcolor%3A%236b7280%3Bline-height%3A1.8%3B%22%3E%E4%BA%8C%E7%BB%B4%E5%B8%83%E5%B1%80%E7%8E%8B%E8%80%85%3Cbr%2F%3E%E9%80%82%E5%90%88%E9%A1%B5%E9%9D%A2%E6%95%B4%E4%BD%93%E6%A1%86%E6%9E%B6%3Cbr%2F%3E%E8%A1%8C%E5%88%97%E7%BD%91%E6%A0%BC%E7%B2%BE%E7%A1%AE%E5%AE%9A%E4%BD%8D%3C%2Fp%3E%0A%3C%2Fdiv%3E%0A%3C%2Fdiv%3E%0A%0A%3Cdiv%20style%3D%22background%3Alinear-gradient(135deg%2C%23f093fb%2C%23f5576c)%3Bcolor%3Awhite%3Bborder-radius%3A12px%3Bpadding%3A24px%3Bmargin-top%3A30px%3Btext-align%3Acenter%3B%22%3E%0A%3Cp%20style%3D%22font-size%3A20px%3Bfont-weight%3Abold%3Bmargin%3A0%200%2010px%200%3B%22%3E%F0%9F%9A%80%20Flexbox%20%E5%A4%84%E7%90%86%E4%B8%80%E7%BB%B4%EF%BC%8CGrid%20%E7%BB%9F%E6%B2%BB%E4%BA%8C%E7%BB%B4%3C%2Fp%3E%0A%3Cp%20style%3D%22margin%3A0%3Bopacity%3A0.9%3B%22%3E%E6%8E%8C%E6%8F%A1%E8%BF%99%E4%B8%A4%E7%A7%8D%E5%B8%83%E5%B1%80%E6%8A%80%E6%9C%AF%EF%BC%8C%E5%89%8D%E7%AB%AF%E9%A1%B5%E9%9D%A2%E5%B8%83%E5%B1%80%E5%86%8D%E4%B9%9F%E4%B8%8D%E6%98%AF%E9%9A%A2%E9%A2%98%3C%2Fp%3E%0A%3C%2Fdiv%3E',
  1534, 61, 0, 1, 0, 0,
  '2026-02-18 09:15:00',
  '2026-02-18 09:15:00'
);

-- 文章4: TypeScript 高级类型体操：从泛型到条件类型的进阶之路
INSERT INTO article (`title`, `subTitle`, `cover`, `type`, `labels`, `content`, `readCount`, `shareCount`, `delFlag`, `status`, `isPreview`, `game`, `createTime`, `updateTime`) VALUES (
  'TypeScript 高级类型体操：从泛型到条件类型的进阶之路',
  '深入 TypeScript 类型系统的核心，掌握泛型约束、映射类型、条件类型等高级技巧',
  'https://picsum.photos/seed/typescript/800/450',
  1,
  'TypeScript,JavaScript,前端',
  '%3Cp%20style%3D%22font-size%3A18px%3Bcolor%3A%237c3aed%3Bfont-weight%3Abold%3Btext-align%3Acenter%3Bmargin-bottom%3A30px%3B%22%3E%F0%9F%93%98%20TypeScript%20%E9%AB%98%E7%BA%A7%E7%B1%BB%E5%9E%8B%E5%AE%8C%E5%85%A8%E6%94%BB%E7%95%A5%3C%2Fp%3E%0A%3Cdiv%20style%3D%22background%3Alinear-gradient(135deg%2C%23667eea%2C%23764ba2)%3Bcolor%3Awhite%3Bborder-radius%3A12px%3Bpadding%3A24px%3Bmargin-top%3A30px%3Btext-align%3Acenter%3B%22%3E%0A%3Cp%20style%3D%22font-size%3A20px%3Bfont-weight%3Abold%3Bmargin%3A0%200%2010px%200%3B%22%3E%F0%9F%8F%86%20%E7%B1%BB%E5%9E%8B%E5%AE%89%E5%85%A8%20%3D%20%E7%94%9F%E4%BA%A7%E5%8A%9B%E5%80%8D%E5%A2%9E%E5%99%A8%3C%2Fp%3E%0A%3Cp%20style%3D%22margin%3A0%3Bopacity%3A0.9%3B%22%3E%E5%A5%BD%E7%9A%84%E7%B1%BB%E5%9E%8B%E8%AE%BE%E8%AE%A1%E8%83%BD%E5%9C%A8%E7%BC%96%E8%AF%91%E9%98%B6%E6%AE%B5%E6%B6%88%E7%81%AD%2090%25%20%E7%9A%84bug%3C%2Fp%3E%0A%3C%2Fdiv%3E',
  2103, 84, 0, 1, 0, 0,
  '2026-03-05 16:45:00',
  '2026-03-05 16:45:00'
);

-- 文章5: 现代前端工程化实践：从脚手架到CI/CD的完整链路
INSERT INTO article (`title`, `subTitle`, `cover`, `type`, `labels`, `content`, `readCount`, `shareCount`, `delFlag`, `status`, `isPreview`, `game`, `createTime`, `updateTime`) VALUES (
  '现代前端工程化实践：从脚手架到CI/CD的完整链路',
  '从前端项目的初始化、代码规范、自动化测试到持续集成部署的全方位介绍',
  'https://picsum.photos/seed/frontendeng/800/450',
  3,
  '前端框架,JavaScript,Vue',
  '%3Cp%20style%3D%22font-size%3A18px%3Bcolor%3A%23ea580c%3Bfont-weight%3Abold%3Btext-align%3Acenter%3Bmargin-bottom%3A30px%3B%22%3E%F0%9F%8F%97%EF%B8%8F%20%E7%8E%B0%E4%BB%A3%E5%89%8D%E7%AB%AF%E5%B7%A5%E7%A8%8B%E5%8C%96%E5%AE%8C%E6%95%B4%E6%8C%87%E5%8D%97%3C%2Fp%3E%0A%3Cdiv%20style%3D%22background%3Alinear-gradient(135deg%2C%23f093fb%2C%23f5576c)%3Bcolor%3Awhite%3Bborder-radius%3A12px%3Bpadding%3A24px%3Bmargin-top%3A30px%3Btext-align%3Acenter%3B%22%3E%0A%3Cp%20style%3D%22font-size%3A20px%3Bfont-weight%3Abold%3Bmargin%3A0%200%2010px%200%3B%22%3E%E2%9A%A1%20%E5%B7%A5%E7%A8%8B%E5%8C%96%E7%9A%84%E6%9C%AC%E8%B4%A8%E6%98%AF%E6%8A%95%E8%B5%84%E6%9C%AA%E6%9D%A5%3C%2Fp%3E%0A%3Cp%20style%3D%22margin%3A0%3Bopacity%3A0.9%3B%22%3E%E5%89%8D%E6%9C%9F%E6%8A%95%E5%85%A5%E7%9A%84%E6%97%B6%E9%97%B4%E4%BC%9A%E5%9C%A8%E5%90%8E%E6%9C%9F%E4%BB%A5%E5%8D%81%E7%9A%84%E5%9B%9E%E6%8A%A5%E7%BB%99%E4%BD%A0%3C%2Fp%3E%0A%3C%2Fdiv%3E',
  867, 34, 0, 1, 0, 0,
  '2026-03-22 11:00:00',
  '2026-03-22 11:00:00'
);

-- 文章6: MySQL 数据库设计规范与性能优化实战经验
INSERT INTO article (`title`, `subTitle`, `cover`, `type`, `labels`, `content`, `readCount`, `shareCount`, `delFlag`, `status`, `isPreview`, `game`, `createTime`, `updateTime`) VALUES (
  'MySQL 数据库设计规范与性能优化实战经验',
  '结合实际案例讲解 MySQL 数据库设计的范式原则和索引优化策略',
  'https://picsum.photos/seed/mysqlperf/800/450',
  2,
  'MySQL,数据库,后端开发',
  '%3Cp%20style%3D%22font-size%3A18px%3Bcolor%3A%230891b2%3Bfont-weight%3Abold%3Btext-align%3Acenter%3Bmargin-bottom%3A30px%3B%22%3E%F0%9F%97%84%EF%B8%8F%20MySQL%20%E6%95%B0%E6%8D%AE%E5%BA%93%E8%AE%BE%E8%AE%A1%E4%B8%8E%E4%BC%98%E5%8C%96%3C%2Fp%3E%0A%3Cdiv%20style%3D%22background%3Alinear-gradient(135deg%2C%2311998a%2C%2338ef7d)%3Bcolor%3Awhite%3Bborder-radius%3A12px%3Bpadding%3A24px%3Bmargin-top%3A30px%3Btext-align%3Acenter%3B%22%3E%0A%3Cp%20style%3D%22font-size%3A20px%3Bfont-weight%3Abold%3Bmargin%3A0%200%2010px%200%3B%22%3E%F0%9F%92%BE%20%E6%95%B0%E6%8D%AE%E5%BA%93%E6%98%AF%E5%BA%94%E7%94%A8%E7%9A%84%E6%A0%B9%E5%9F%BA%3C%2Fp%3E%0A%3Cp%20style%3D%22margin%3A0%3Bopacity%3A0.9%3B%22%3E%E8%8A%B1%E6%97%B6%E9%97%B4%E5%81%9A%E5%A5%BD%E8%AE%BE%E8%AE%A1%E5%92%8C%E4%BC%98%E5%8C%96%EF%BC%8C%E5%90%8E%E7%BB%AD%E7%9A%84%E6%80%A7%E8%83%BD%E5%9B%9E%E6%8A%A5%E6%98%AF%E5%B7%A8%E5%A4%A7%E7%9A%84%3C%2Fp%3E%0A%3C%2Fdiv%3E',
  742, 29, 0, 1, 0, 0,
  '2026-04-01 08:30:00',
  '2026-04-01 08:30:00'
);


-- =====================================================
-- 第四部分：业务数据（评论 / 音乐 / 友链 / 朋友圈 / 打赏 / 日志）
-- 音乐源已统一为 QQ 音乐格式
-- =====================================================

-- 先清理业务数据
DELETE FROM `comment`;
DELETE FROM `zone`;
DELETE FROM `musics`;

-- =============================
-- 评论数据 (comment)
-- type: 0=留言板 1=评论
-- =============================

-- 留言板评论 (type=0)
INSERT INTO `comment` (`id`, `qq`, `nickName`, `avatarUrl`, `email`, `websiteUrl`, `isPrivacy`, `isEmailFeekback`, `browser`, `os`, `ip`, `city`, `time`, `comment`, `articleId`, `pId`, `toId`, `toNickName`, `type`, `likeCount`, `isCheck`) VALUES
('c001', '123456789', '云游客', 'https://thirdqq.qlogo.cn/0/123456789/100', 'yke@163.com', 'https://yke.dev', 0, 0, 'Chrome 120', 'Windows 11', '192.168.1.1', '北京市', '2026-03-10 09:15:23', '博客真不错，风格很清爽，加油！', 0, '0', '0', '', 0, 5, 1),
('c002', '987654321', '前端小白', 'https://thirdqq.qlogo.cn/0/987654321/100', 'xiaobai@qq.com', '', 0, 0, 'Firefox 121', 'macOS 14', '192.168.1.2', '上海市', '2026-03-12 14:22:10', '大佬的Vue3文章写得太好了，学到了很多！', 0, '0', '0', '', 0, 8, 1),
('c003', '111222333', '代码诗人', 'https://thirdqq.qlogo.cn/0/111222333/100', 'poet@outlook.com', 'https://codepoet.cn', 0, 0, 'Chrome 120', 'Windows 10', '192.168.1.3', '深圳市', '2026-03-15 20:45:33', '路过留个脚印，站长的技术栈好全啊', 0, '0', '0', '', 0, 3, 1),
('c004', '444555666', '全栈达人', 'https://thirdqq.qlogo.cn/0/444555666/100', 'fullstack@gmail.com', '', 0, 0, 'Safari 17', 'macOS 14', '192.168.1.4', '广州市', '2026-03-18 11:08:56', '期待更多高质量的技术分享~', 0, '0', '0', '', 0, 2, 1),
('c005', '777888999', '摸鱼工程师', 'https://thirdqq.qlogo.cn/0/777888999/100', 'moyu@163.com', 'https://moyu.dev', 0, 1, 'Chrome 119', 'Windows 11', '192.168.1.5', '杭州市', '2026-03-20 16:30:12', '下班摸鱼来看看博客，顺便学点东西', 0, '0', '0', '', 0, 6, 1);

-- 回复留言板评论
INSERT INTO `comment` (`id`, `qq`, `nickName`, `avatarUrl`, `email`, `websiteUrl`, `isPrivacy`, `isEmailFeekback`, `browser`, `os`, `ip`, `city`, `time`, `comment`, `articleId`, `pId`, `toId`, `toNickName`, `type`, `likeCount`, `isCheck`) VALUES
('c006', '000111222', '博主', 'https://thirdqq.qlogo.cn/0/000111222/100', 'admin@163.com', '', 0, 0, 'Chrome 120', 'Windows 11', '127.0.0.1', '北京市', '2026-03-10 10:20:00', '感谢支持！会继续努力的~', 0, 'c001', 'c001', '云游客', 0, 3, 1),
('c007', '000111222', '博主', 'https://thirdqq.qlogo.cn/0/000111222/100', 'admin@163.com', '', 0, 0, 'Chrome 120', 'Windows 11', '127.0.0.1', '北京市', '2026-03-12 15:30:00', '谢谢认可，后续会出更多Vue3相关的文章！', 0, 'c002', 'c002', '前端小白', 0, 4, 1);

-- 文章评论 (type=1): Vue3 组合式API
INSERT INTO `comment` (`id`, `qq`, `nickName`, `avatarUrl`, `email`, `websiteUrl`, `isPrivacy`, `isEmailFeekback`, `browser`, `os`, `ip`, `city`, `time`, `comment`, `articleId`, `pId`, `toId`, `toNickName`, `type`, `likeCount`, `isCheck`) VALUES
('c101', '123456001', 'Vue新手', 'https://thirdqq.qlogo.cn/0/123456001/100', 'vuenewbie@qq.com', '', 0, 0, 'Chrome 120', 'Windows 11', '192.168.2.1', '成都市', '2026-02-01 09:12:33', 'ref和reactive的区别讲得很清楚，之前一直搞混，现在终于理解了！', 1, '0', '0', '', 1, 12, 1),
('c102', '123456002', 'TypeScript爱好者', 'https://thirdqq.qlogo.cn/0/123456002/100', 'tslover@163.com', 'https://ts.dev', 0, 0, 'Chrome 119', 'macOS 14', '192.168.2.2', '南京市', '2026-02-03 14:28:45', '组合式API对TS的类型推断确实友好多了，再也不用写那么多类型断言了', 1, '0', '0', '', 1, 7, 1),
('c103', '123456003', '资深前端', 'https://thirdqq.qlogo.cn/0/123456003/100', 'senior@qq.com', '', 0, 0, 'Edge 120', 'Windows 10', '192.168.2.3', '武汉市', '2026-02-05 11:45:22', '建议补充一下watchEffect的用法，和watch对比一下会更完整', 1, '0', '0', '', 1, 5, 1),
('c104', '000111222', '博主', 'https://thirdqq.qlogo.cn/0/000111222/100', 'admin@163.com', '', 0, 0, 'Chrome 120', 'Windows 11', '127.0.0.1', '北京市', '2026-02-05 12:00:00', '好的，后续会补充watchEffect的内容，感谢建议！', 1, 'c103', 'c103', '资深前端', 1, 3, 1);

-- 文章评论: Node.js 后端架构
INSERT INTO `comment` (`id`, `qq`, `nickName`, `avatarUrl`, `email`, `websiteUrl`, `isPrivacy`, `isEmailFeekback`, `browser`, `os`, `ip`, `city`, `time`, `comment`, `articleId`, `pId`, `toId`, `toNickName`, `type`, `likeCount`, `isCheck`) VALUES
('c201', '123456011', '后端菜鸟', 'https://thirdqq.qlogo.cn/0/123456011/100', 'nodejsnewbie@qq.com', '', 0, 0, 'Chrome 120', 'Windows 11', '192.168.3.1', '西安市', '2026-01-20 16:20:11', '中间件那部分讲得太好了，终于理解了洋葱模型！', 2, '0', '0', '', 1, 9, 1),
('c202', '123456012', '架构师小明', 'https://thirdqq.qlogo.cn/0/123456012/100', 'architect@163.com', 'https://arch.dev', 0, 0, 'Chrome 119', 'Ubuntu 22', '192.168.3.2', '北京市', '2026-01-22 10:55:33', '生产环境用PM2集群模式确实简单有效，推荐再加一个Docker部署的方案', 2, '0', '0', '', 1, 6, 1);

-- 文章评论: CSS 布局
INSERT INTO `comment` (`id`, `qq`, `nickName`, `avatarUrl`, `email`, `websiteUrl`, `isPrivacy`, `isEmailFeekback`, `browser`, `os`, `ip`, `city`, `time`, `comment`, `articleId`, `pId`, `toId`, `toNickName`, `type`, `likeCount`, `isCheck`) VALUES
('c301', '123456021', 'CSS艺术家', 'https://thirdqq.qlogo.cn/0/123456021/100', 'cssartist@qq.com', '', 0, 0, 'Firefox 121', 'Windows 10', '192.168.4.1', '长沙市', '2026-02-10 08:30:44', 'Grid布局的实战案例太实用了，直接用到项目里了！', 3, '0', '0', '', 1, 15, 1),
('c302', '123456022', 'UI设计师', 'https://thirdqq.qlogo.cn/0/123456022/100', 'uidesigner@163.com', '', 0, 0, 'Safari 17', 'macOS 14', '192.168.4.2', '厦门市', '2026-02-12 19:15:28', '作为设计师也觉得这篇文章写得很清楚，终于能和开发沟通布局方案了', 3, '0', '0', '', 1, 4, 1),
('c303', '123456023', '布局困难户', 'https://thirdqq.qlogo.cn/0/123456023/100', 'layout@qq.com', '', 1, 0, 'Chrome 120', 'Windows 11', '192.168.4.3', '重庆市', '2026-02-14 13:42:19', 'Flex和Grid终于搞明白了，谢谢博主！', 3, '0', '0', '', 1, 8, 1);

-- 文章评论: TypeScript 高级类型
INSERT INTO `comment` (`id`, `qq`, `nickName`, `avatarUrl`, `email`, `websiteUrl`, `isPrivacy`, `isEmailFeekback`, `browser`, `os`, `ip`, `city`, `time`, `comment`, `articleId`, `pId`, `toId`, `toNickName`, `type`, `likeCount`, `isCheck`) VALUES
('c401', '123456031', 'TS体操选手', 'https://thirdqq.qlogo.cn/0/123456031/100', 'tsgym@qq.com', '', 0, 0, 'Chrome 120', 'Windows 11', '192.168.5.1', '天津市', '2026-01-08 10:22:55', '条件类型和映射类型那部分，看了三遍才消化，干货满满！', 4, '0', '0', '', 1, 11, 1),
('c402', '123456032', '类型探险家', 'https://thirdqq.qlogo.cn/0/123456032/100', 'typeexplorer@163.com', 'https://ts.dev', 0, 0, 'Chrome 119', 'macOS 14', '192.168.5.2', '苏州市', '2026-01-10 15:08:37', 'infer关键字原来这么强大，模板字面量类型简直是黑魔法', 4, '0', '0', '', 1, 7, 1);

-- 文章评论: 前端工程化 & MySQL
INSERT INTO `comment` (`id`, `qq`, `nickName`, `avatarUrl`, `email`, `websiteUrl`, `isPrivacy`, `isEmailFeekback`, `browser`, `os`, `ip`, `city`, `time`, `comment`, `articleId`, `pId`, `toId`, `toNickName`, `type`, `likeCount`, `isCheck`) VALUES
('c501', '123456041', '工程化实践者', 'https://thirdqq.qlogo.cn/0/123456041/100', 'engpractice@qq.com', '', 0, 0, 'Chrome 120', 'Windows 11', '192.168.6.1', '郑州市', '2026-03-01 09:55:12', 'Monorepo管理那块讲得很好，我们团队正好在考虑迁移', 5, '0', '0', '', 1, 5, 1),
('c601', '123456051', 'DBA小白', 'https://thirdqq.qlogo.cn/0/123456051/100', 'dbajunior@qq.com', '', 0, 0, 'Chrome 120', 'Windows 10', '192.168.7.1', '青岛市', '2026-02-25 14:30:22', '索引优化那部分太实用了，我的慢查询终于有救了！', 6, '0', '0', '', 1, 10, 1),
('c602', '123456052', 'SQL老司机', 'https://thirdqq.qlogo.cn/0/123456052/100', 'sqldriver@163.com', '', 0, 0, 'Chrome 119', 'Windows 11', '192.168.7.2', '大连市', '2026-02-27 17:20:45', '三大范式和反范式的权衡讲得很到位，实际开发中确实不能死守范式', 6, '0', '0', '', 1, 6, 1);

-- =============================
-- 打赏用户 (donate)
-- =============================
INSERT INTO `donate` (`id`, `name`, `url`, `profile`, `avatar`, `money`, `createTime`, `updateTime`) VALUES
(1, '云游客', 'https://yke.dev', '博客真不错', '云', '6.66', '2026-01-10 10:00:00', '2026-01-10 10:00:00'),
(2, '前端小白', '', 'Vue3文章写得好', '前', '8.88', '2026-01-20 14:00:00', '2026-01-20 14:00:00'),
(3, '代码诗人', 'https://codepoet.cn', '技术栈好全', '诗', '18.88', '2026-02-15 09:00:00', '2026-02-15 09:00:00'),
(4, '全栈达人', '', '继续加油，出更多好文章', '全', '8.88', '2026-03-05 20:10:00', '2026-03-05 20:10:00'),
(5, 'DBA小白', '', 'MySQL文章救了我的慢查询', 'D', '15.00', '2026-03-10 14:00:00', '2026-03-10 14:00:00'),
(6, '架构师小明', 'https://arch.dev', '你的文章质量很高，值得支持', '架', '50.00', '2026-03-15 11:20:00', '2026-03-15 11:20:00');

-- =============================
-- 友情链接 (friend_link)
-- =============================
INSERT INTO `friend_link` (`id`, `name`, `url`, `profile`, `isQQ`, `logo`, `status`, `createTime`) VALUES
(1, '云游客的博客', 'https://yke.dev', '全栈开发者个人博客', 1, '123456789', 1, '2026-01-10 10:00:00'),
(2, '掘金社区', 'https://juejin.cn/', '开发者社区', 0, 'https://lf3-cdn-tos.bytecdntp.com/cdn/expire-1-M/byted-acms-assets/2.2.0/favicon.ico', 1, '2026-01-15 10:00:00'),
(3, 'MDN Web Docs', 'https://developer.mozilla.org/', 'Mozilla开发者网络', 0, 'https://developer.mozilla.org/favicon-48x48.png', 1, '2026-01-20 10:00:00'),
(4, 'Vue.js 官方文档', 'https://cn.vuejs.org/', 'Vue.js 官方中文文档', 0, 'https://cn.vuejs.org/logo.svg', 1, '2026-01-25 10:00:00'),
(5, 'GitHub', 'https://github.com/', '全球最大代码托管平台', 0, 'https://github.githubassets.com/favicons/favicon.svg', 1, '2026-02-01 10:00:00'),
(6, 'JavaScript.info', 'https://javascript.info/', 'Modern JavaScript Tutorial from basics to advanced', 0, 'https://javascript.info/favicon.ico', 1, '2026-02-01 10:00:00'),
(7, '前端早读课', 'https://mp.weixin.qq.com/s/frontend', '每日分享前端技术文章与行业动态', 1, '987654321', 1, '2026-02-05 09:30:00'),
(8, 'Vue.js 官方文档', 'https://cn.vuejs.org/', 'Vue.js 渐进式JavaScript框架官方中文文档', 0, 'https://cn.vuejs.org/logo.svg', 1, '2026-02-10 10:00:00'),
(9, 'MDN Web Docs', 'https://developer.mozilla.org/', 'Mozilla开发者网络，最权威的Web技术文档', 0, 'https://developer.mozilla.org/favicon-48x48.png', 1, '2026-02-15 10:00:00'),
(10, '掘金', 'https://juejin.cn/', '开发者社区，分享技术文章与行业动态', 0, 'https://lf3-cdn-tos.bytecdntp.com/cdn/expire-1-M/byted-acms-assets/2.2.0/favicon.ico', 1, '2026-02-20 10:00:00');

-- =============================
-- 朋友圈/随笔 (zone)
-- type: 0=朋友圈 1=视频
-- =============================
INSERT INTO `zone` (`id`, `type`, `text`, `imgs`, `remark`, `createTime`, `updateTime`, `city`, `os`, `browser`, `status`) VALUES
(1, 0, '今天终于把博客系统的评论功能上线了，支持QQ头像自动获取和邮件通知，欢迎大家来体验！', 'https://picsum.photos/seed/zone1/400/300', '评论功能上线', '2026-03-01 10:00:00', '2026-03-01 10:00:00', '北京市', 'Windows 11', 'Chrome 120', 1),
(2, 0, '最近在研究 Rust，感觉所有权系统真的很有意思，内存安全不再依赖 GC，编译期就能保证。以后有机会分享一些学习心得。', '', 'Rust学习', '2026-03-05 14:30:00', '2026-03-05 14:30:00', '北京市', 'macOS 14', 'Chrome 120', 1),
(3, 0, '周末去了一趟奥森公园，春天的北京真的很美', 'https://picsum.photos/seed/park1/400/300,https://picsum.photos/seed/park2/400/300,https://picsum.photos/seed/park3/400/300', '春日出游', '2026-03-08 18:00:00', '2026-03-08 18:00:00', '北京市', 'iPhone 15', 'Safari 17', 1),
(4, 0, '推荐一个 VS Code 插件：Error Lens，可以直接在代码行内显示错误信息，再也不用来回看 Problems 面板了！', '', 'VS Code 插件推荐', '2026-03-12 09:15:00', '2026-03-12 09:15:00', '北京市', 'Windows 11', 'Chrome 120', 1),
(5, 0, 'Vue 3.5 发布了！Reactive Props 解构终于稳定了，还有 useId() 和 Deferred Teleport 等新特性，赶紧升级！', '', 'Vue 3.5', '2026-03-15 11:00:00', '2026-03-15 11:00:00', '北京市', 'Windows 11', 'Chrome 120', 1),
(6, 0, '分享一个小技巧：在 Chrome DevTools 中，选中元素后按 H 键可以快速隐藏/显示元素，调试布局时超好用！', '', 'Chrome DevTools技巧', '2026-03-18 16:45:00', '2026-03-18 16:45:00', '北京市', 'Windows 11', 'Chrome 120', 1),
(7, 0, '今天给博客加了个暗黑模式，使用 CSS 变量 + prefers-color-scheme 实现，感觉还是挺顺利的。', 'https://picsum.photos/seed/darkmode/400/300', '暗黑模式', '2026-03-20 20:30:00', '2026-03-20 20:30:00', '北京市', 'macOS 14', 'Chrome 120', 1),
(8, 0, '读完了《重构：改善既有代码的设计》这本书，推荐给每一个想提升代码质量的开发者。重构不是重写，小步前进才是正道。', '', '读书笔记', '2026-03-25 21:00:00', '2026-03-25 21:00:00', '北京市', 'Windows 11', 'Chrome 120', 1);

-- =============================
-- 音乐 (musics) - QQ 音乐源（第三方API + 官方封面）
-- =============================
INSERT INTO `musics` (`id`, `title`, `cover`, `cretor`, `type`, `src`, `artist`, `create_time`, `update_time`, `remark`) VALUES
(1, '晴天', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000000MkMni19ClKG.jpg', '博主', '华语', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=0039MnYb0qxYhV', '周杰伦', '2026-01-01 10:00:00', '2026-01-01 10:00:00', '经典华语'),
(2, '七里香', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000003DFRzD192KKD.jpg', '博主', '华语', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=004Z8Ihr0JIu5s', '周杰伦', '2026-01-01 10:00:00', '2026-01-01 10:00:00', '青春回忆'),
(3, '起风了', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000003j3NMw1ZBpsv.jpg', '博主', '华语', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=0004jPDk2eB2dt', '买辣椒也用券', '2026-01-05 11:00:00', '2026-01-05 11:00:00', '热门翻唱'),
(4, '平凡之路', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000002aRnZM0garaC.jpg', '博主', '华语', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=000T1Ws32MWrUj', '朴树', '2026-01-05 11:00:00', '2026-01-05 11:00:00', '电影后会无期'),
(5, 'See You Again', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000004Ws4fG3pT6eA.jpg', '博主', '欧美', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=004PgwF51nVObL', 'Wiz Khalifa', '2026-01-10 09:00:00', '2026-01-10 09:00:00', '速度与激情'),
(6, '夜的第七章', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000002jLGWe16Tf1H.jpg', '博主', '华语', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=0010ibBn4bYFTk', '周杰伦', '2026-01-10 09:00:00', '2026-01-10 09:00:00', '依然范特西'),
(7, '光年之外', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000001mTkmb4GJlh4.jpg', '博主', '华语', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=002E3MtF0IAMMY', '邓紫棋', '2026-01-15 14:00:00', '2026-01-15 14:00:00', '太空旅客'),
(8, 'Shape of You', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000001uSQEE2WdFLN.jpg', '博主', '欧美', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=0041gObR2QG98x', 'Ed Sheeran', '2026-01-15 14:00:00', '2026-01-15 14:00:00', '流行经典'),
(9, '稻香', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000002Neh8l0uciQZ.jpg', '博主', '华语', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=003aAYrm3GE0Ac', '周杰伦', '2026-01-20 10:00:00', '2026-01-20 10:00:00', '魔杰座'),
(10, '孤勇者', 'https://y.gtimg.cn/music/photo_new/T002R300x300M000001uaPM93kxk1R.jpg', '博主', '华语', 'https://api.xingzhige.com/QQMusicDemo/api.php?types=url&id=003UkWuI0E8U0l', '陈奕迅', '2026-01-20 10:00:00', '2026-01-20 10:00:00', '英雄联盟');

-- =============================
-- 博客访问日志 (logs)
-- type=1 表示博客访问
-- =============================
INSERT INTO `logs` (`id`, `username`, `ip`, `city`, `sheng`, `shi`, `xian`, `browser`, `os`, `isp`, `type`, `create_time`, `last_visit_time`) VALUES
(1, 'visitor', '127.0.0.1', '本地', '本地', '本地', '本地', 'Chrome 120', 'Windows 11', '本地', 1, '2026-03-01 09:00:00', '2026-03-01 09:00:00'),
(2, 'visitor', '220.181.38.148', '北京', '北京市', '北京市', '海淀区', 'Chrome 120', 'Windows 10', '中国电信', 1, '2026-03-01 10:00:00', '2026-03-01 10:00:00'),
(3, 'visitor', '183.232.171.106', '广州', '广东省', '广州市', '天河区', 'Chrome 119', 'macOS 14', '中国联通', 1, '2026-03-01 11:00:00', '2026-03-01 11:00:00'),
(4, 'visitor', '113.240.230.176', '成都', '四川省', '成都市', '武侯区', 'Firefox 121', 'Windows 11', '中国移动', 1, '2026-03-02 09:00:00', '2026-03-02 09:00:00'),
(5, 'visitor', '117.136.42.177', '深圳', '广东省', '深圳市', '南山区', 'Safari 17', 'iPhone 15', '中国移动', 1, '2026-03-03 10:00:00', '2026-03-03 10:00:00'),
(6, 'visitor', '218.30.116.12', '上海', '上海市', '上海市', '浦东新区', 'Chrome 120', 'macOS 14', '中国电信', 1, '2026-03-04 11:00:00', '2026-03-04 11:00:00'),
(7, 'visitor', '124.64.19.102', '武汉', '湖北省', '武汉市', '洪山区', 'Edge 120', 'Windows 10', '中国电信', 1, '2026-03-05 09:00:00', '2026-03-05 09:00:00'),
(8, 'visitor', '61.140.60.150', '南京', '江苏省', '南京市', '鼓楼区', 'Chrome 119', 'Windows 11', '中国电信', 1, '2026-03-06 10:00:00', '2026-03-06 10:00:00'),
(9, 'visitor', '111.175.197.70', '西安', '陕西省', '西安市', '雁塔区', 'Chrome 120', 'Windows 11', '中国移动', 1, '2026-03-07 09:00:00', '2026-03-07 09:00:00'),
(10, 'visitor', '122.228.200.135', '杭州', '浙江省', '杭州市', '西湖区', 'Chrome 120', 'macOS 14', '中国联通', 1, '2026-03-08 10:00:00', '2026-03-08 10:00:00'),
(11, 'visitor', '210.22.12.67', '重庆', '重庆市', '重庆市', '渝中区', 'Firefox 121', 'Windows 10', '中国联通', 1, '2026-03-09 11:00:00', '2026-03-09 11:00:00'),
(12, 'visitor', '116.23.167.91', '青岛', '山东省', '青岛市', '市南区', 'Chrome 120', 'Windows 11', '中国电信', 1, '2026-03-10 09:00:00', '2026-03-10 09:00:00'),
(13, 'visitor', '202.102.41.88', '大连', '辽宁省', '大连市', '中山区', 'Chrome 120', 'macOS 14', '中国电信', 1, '2026-03-11 10:00:00', '2026-03-11 10:00:00'),
(14, 'visitor', '223.104.1.1', '北京市', '北京市', '北京市', '朝阳区', 'Chrome 120', 'Windows 11', '中国移动', 1, '2026-03-01 09:00:00', '2026-03-01 09:00:00'),
(15, 'visitor', '114.88.2.3', '上海市', '上海市', '上海市', '浦东新区', 'Chrome 119', 'macOS 14', '中国电信', 1, '2026-03-01 10:15:00', '2026-03-01 10:15:00'),
(16, 'visitor', '183.6.4.5', '广州市', '广东省', '广州市', '天河区', 'Safari 17', 'iPhone 15', '中国电信', 1, '2026-03-01 11:30:00', '2026-03-01 11:30:00'),
(17, 'visitor', '117.136.6.7', '深圳市', '广东省', '深圳市', '南山区', 'Chrome 120', 'Windows 10', '中国移动', 1, '2026-03-01 14:00:00', '2026-03-01 14:00:00'),
(18, 'visitor', '221.176.8.9', '成都市', '四川省', '成都市', '武侯区', 'Firefox 121', 'Windows 11', '中国联通', 1, '2026-03-02 09:30:00', '2026-03-02 09:30:00'),
(19, 'visitor', '61.148.10.11', '杭州市', '浙江省', '杭州市', '西湖区', 'Chrome 120', 'macOS 14', '中国联通', 1, '2026-03-02 10:45:00', '2026-03-02 10:45:00'),
(20, 'visitor', '220.181.12.13', '南京市', '江苏省', '南京市', '鼓楼区', 'Chrome 119', 'Windows 11', '中国电信', 1, '2026-03-02 15:20:00', '2026-03-02 15:20:00'),
(21, 'visitor', '113.200.14.15', '武汉市', '湖北省', '武汉市', '洪山区', 'Edge 120', 'Windows 10', '中国电信', 1, '2026-03-03 08:10:00', '2026-03-03 08:10:00'),
(22, 'visitor', '111.47.16.17', '西安市', '陕西省', '西安市', '雁塔区', 'Chrome 120', 'Windows 11', '中国移动', 1, '2026-03-03 11:00:00', '2026-03-03 11:00:00'),
(23, 'visitor', '124.65.18.19', '长沙市', '湖南省', '长沙市', '岳麓区', 'Chrome 120', 'macOS 14', '中国联通', 1, '2026-03-03 16:30:00', '2026-03-03 16:30:00'),
(24, 'visitor', '218.30.20.21', '天津市', '天津市', '天津市', '南开区', 'Safari 17', 'macOS 14', '中国电信', 1, '2026-03-04 09:45:00', '2026-03-04 09:45:00'),
(25, 'visitor', '202.102.22.23', '苏州市', '江苏省', '苏州市', '姑苏区', 'Chrome 119', 'Windows 11', '中国电信', 1, '2026-03-04 13:20:00', '2026-03-04 13:20:00'),
(26, 'visitor', '210.22.24.25', '重庆市', '重庆市', '重庆市', '渝中区', 'Firefox 121', 'Windows 10', '中国联通', 1, '2026-03-05 10:00:00', '2026-03-05 10:00:00'),
(27, 'visitor', '116.23.26.27', '青岛市', '山东省', '青岛市', '市南区', 'Chrome 120', 'Windows 11', '中国电信', 1, '2026-03-05 14:30:00', '2026-03-05 14:30:00'),
(28, 'visitor', '122.224.28.29', '大连市', '辽宁省', '大连市', '中山区', 'Chrome 120', 'macOS 14', '中国电信', 1, '2026-03-05 18:00:00', '2026-03-05 18:00:00');


-- =====================================================
-- 第五部分：数据修复（角色字段兼容性）
-- =====================================================

-- 修复 sys_role 表中的 dept_check_strictly 字段类型问题
UPDATE `sys_role` SET `dept_check_strictly` = '1' WHERE `dept_check_strictly` = 1;

-- 确保 sys_user 表中访客角色引用正确
UPDATE `sys_user` SET `role` = 105, `role_key` = 'visitor', `role_str` = '访客' WHERE `role_key` = 'visitor';


SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================
-- 初始化完成！
-- 账号：admin / 密码：原始加密值（需通过后台重置或自行加密）
-- =====================================================
