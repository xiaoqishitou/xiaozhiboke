<template>
  <div class="login">
    <div class="login-card" :style="{ width: isMobile() ? '360px' : '420px' }">
      <!-- Logo & Title -->
      <div class="card-header">
        <div class="logo-wrap" @click="$router.push('/view')">
          <img :src="logoUrl" class="logo-img" />
          <h2 class="title-text">{{ appTitle() }}</h2>
        </div>
        <p class="sub-title">欢迎回来，请登录您的账号</p>
      </div>

      <!-- Form -->
      <el-form ref="loginForm"
        :model="state.loginForm"
        :rules="state.loginRules"
        @keyup.enter.native="handleLogin">
        <el-form-item prop="username">
          <el-input v-model="state.loginForm.username" type="text" auto-complete="off" placeholder="账号"
            @blur="handleUsernameChange" @change="handleUsernameChange" size="large">
            <template #prefix><el-icon><User /></el-icon></template>
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="state.loginForm.password" :type="state.showPwd ? 'text' : 'password'"
            auto-complete="off" placeholder="密码" size="large">
            <template #prefix><el-icon><Lock /></el-icon></template>
            <template #suffix>
              <el-icon class="pwd-toggle" @click="showPwd"><Hide v-show="state.showPwd" /><View v-show="!state.showPwd" /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item class="code-input" prop="code" v-if="state.captchaEnabled">
          <el-input v-model="state.loginForm.code" auto-complete="off" placeholder="验证码" size="large"
            @keyup.enter.native="handleLogin">
            <template #prefix><el-icon><More /></el-icon></template>
          </el-input>
          <div @click="getCode" class="code-img" v-html="state.codeUrl"></div>
        </el-form-item>

        <div class="form-options">
          <el-checkbox v-model="state.loginForm.rememberMe">记住密码</el-checkbox>
        </div>

        <el-button :loading="state.loading" type="primary" size="large" class="submit-btn" @click.prevent="handleLogin">
          {{ state.loading ? '登录中...' : '登 录' }}
        </el-button>

        <div class="form-footer">
          <router-link class="link-type" :to="'/register'">还没有账号？立即注册</router-link>
          <router-link v-if="state.resetpwd" class="link-type link-forgot" :to="'/resetpwd'">忘记密码</router-link>
        </div>
      </el-form>

      <div class="login-tip">访客账号：visitor / 密码：visitor123</div>
    </div>

    <!-- Footer -->
    <div class="page-footer">
      <span>{{ appPCFooter() }}</span>
      <span class="footer-beian" @click="toBeianAddress">备案号: {{ getBeianText() }}</span>
    </div>
  </div>
</template>

<script setup lang="ts" name="Login">
import { getCodeImg } from '@/api/login';
import logoUrl from '@/assets/images/logo.png';
import { useAppStore } from '@/store/common';
import { usePGCStore } from '@/store/projectGloabalConfig';
import { appPCFooter, appTitle, isMobile, getBeianText,toBeianAddress } from '@/utils/common';
import { decrypt, encrypt } from '@/utils/jsencrypt';
import { ElMessage, ElNotification } from 'element-plus';
import Cookies from 'js-cookie';
import { reactive, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const store = useAppStore();
const pgc = usePGCStore();

let themeColor = ref(pgc.themeColor || '#409eff');

const state = reactive({
  codeUrl: '',
  loginForm: {
    username: '',
    password: '',
    rememberMe: false,
    code: '',
    uuid: ''
  },
  loginRules: {
    username: [{ required: true, trigger: 'blur', message: '请输入您的账号' }],
    password: [{ required: true, trigger: 'blur', message: '请输入您的密码' }],
    code: [{ required: true, trigger: 'change', message: '请输入验证码' }]
  },
  showPwd: false,
  loading: false,
  captchaEnabled: true,
  register: true,
  resetpwd: true
});

const loginForm = ref();

const showPwd = () => { state.showPwd = !state.showPwd; };

const getCookie = () => {
  const username = Cookies.get('username');
  const password = Cookies.get('password');
  const rememberMe = Cookies.get('rememberMe');
  state.loginForm = {
    username: username === undefined ? state.loginForm.username : username,
    password: password === undefined ? state.loginForm.password : decrypt(password),
    rememberMe: rememberMe === undefined ? false : Boolean(rememberMe)
  };
};

const getCode = () => {
  getCodeImg().then(res => {
    state.codeUrl = (res as any).img;
    state.loginForm.code = (res as any).text;
  });
};
getCode();

const handleUsernameChange = () => {
  if(state.loginForm.username === 'visitor') { state.loginForm.password = 'visitor123'; }
};

const handleLogin = () => {
  loginForm.value.validate(valid => {
    if (valid) {
      state.loading = true;
      if (state.loginForm.rememberMe) {
        Cookies.set('username', state.loginForm.username, { expires: 30 });
        Cookies.set('password', encrypt(state.loginForm.password), { expires: 30 });
        Cookies.set('rememberMe', String(state.loginForm.rememberMe), { expires: 30 });
      } else {
        Cookies.remove('username');
        Cookies.remove('password');
        Cookies.remove('rememberMe');
      }
      store.LOGIN({ ...state.loginForm, password: encrypt(state.loginForm.password) })
        .then(() => {
          setTimeout(() => {
            if(state.loginForm.username === 'visitor') {
              ElNotification({ title: '提示', message: '您登录的是访客角色！操作已限制！如需更多权限请联系管理员！', type: 'warning', duration: 5000 });
            }
            ElMessage.success('登录成功！');
            state.loading = false;
            router.push({ path: '/index' });
          }, 1000);
        }).catch(() => { state.loading = false; getCode(); });
    }
  });
};
getCookie();
watch(() => pgc.themeColor, newVal => { themeColor.value = newVal; });
watch(() => state.loginForm.username, () => handleUsernameChange(), { immediate: true });
</script>

<style scoped lang="scss">
$primary-color: #409eff;
$bg-color: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
$text-dark: #303133;
$text-gray: #909399;

.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: $bg-color;
  position: relative;
  overflow: hidden;

  // 装饰圆圈
  &::before, &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    opacity: 0.1;
  }
  &::before {
    width: 500px; height: 500px;
    top: -150px; right: -150px;
    background: rgba(255,255,255,0.15);
  }
  &::after {
    width: 400px; height: 400px;
    bottom: -120px; left: -120px;
    background: rgba(255,255,255,0.08);
  }
}

.login-card {
  background: #fff;
  border-radius: 16px;
  padding: 40px 36px 24px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  z-index: 10;
  animation: slideUp 0.5s ease-out;
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.card-header {
  text-align: center;
  margin-bottom: 32px;
  .logo-wrap {
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    margin-bottom: 8px;
  }
  .logo-img {
    width: 36px; height: 36px; margin-right: 10px; border-radius: 8px;
  }
  .title-text {
    font-size: 22px;
    color: $text-dark;
    margin: 0;
    font-weight: 700;
    letter-spacing: 1px;
  }
  .sub-title {
    font-size: 14px; color: $text-gray; margin: 0;
  }
}

// Element Plus 覆盖样式
:deep(.el-input__wrapper) {
  border-radius: 8px;
  box-shadow: 0 0 0 1px #dcdfe6 inset;
  transition: all 0.3s ease;
  &:hover { box-shadow: 0 0 0 1px $primary-color inset; }
  &.is-focus { box-shadow: 0 0 0 2px rgba($primary-color, 0.2) inset; }
}

:deep(.el-form-item) { margin-bottom: 20px; }

.form-options {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 20px; font-size: 13px;
}

.submit-btn {
  width: 100%;
  border-radius: 8px;
  font-size: 16px;
  letter-spacing: 4px;
  height: 44px;
  transition: all 0.3s ease;
  &:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba($primary-color, 0.4); }
}

.form-footer {
  display: flex; justify-content: space-between; margin-top: 18px; font-size: 13px;
  .link-type {
    color: $primary-color; text-decoration: none; transition: color 0.3s;
    &:hover { color: darken($primary-color, 10%); }
  }
  .link-forgot { color: $text-gray;
    &:hover { color: $primary-color; }
  }
}

.pwd-toggle {
  cursor: pointer; color: $text-gray; transition: color 0.3s;
  &:hover { color: $primary-color; }
}

.login-tip {
  margin-top: 16px; font-size: 12px; text-align: center;
  color: rgba(255,255,255,0.55); letter-spacing: 0.5px;
}

.page-footer {
  position: fixed; bottom: 0; left: 0; width: 100%;
  display: flex; justify-content: center; gap: 20px;
  padding: 16px; color: rgba(255,255,255,0.45);
  font-size: 12px; letter-spacing: 0.5px; z-index: 10;
  .footer-beian { cursor: pointer; &:hover { color: rgba(255,255,255,0.75); } }
}

.code-input {
  display: flex; align-items: center;
  .code-img {
    height: 38px; width: 100px; margin-left: 10px;
    border: 1px solid #dcdfe6; border-radius: 6px;
    cursor: pointer; transition: all 0.3s;
    &:hover { border-color: $primary-color; }
  }
}

@media (max-width: 480px) {
  .login-card { padding: 28px 24px 20px; margin: 0 16px; width: calc(100% - 32px)!important; }
  .card-header { .title-text { font-size: 19px; } .sub-title { font-size: 13px; } }
}
</style>