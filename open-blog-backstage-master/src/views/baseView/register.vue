<template>
  <div class="register">
    <div class="register-card" :style="{ width: isMobile() ? '360px' : '440px' }">
      <!-- Header -->
      <div class="card-header">
        <div class="logo-wrap" @click="$router.push('/view')">
          <img :src="logoUrl" class="logo-img" />
          <h2 class="title-text">{{ appTitle() }}</h2>
        </div>
        <p class="sub-title">创建一个新账号</p>
      </div>

      <!-- Form -->
      <el-form ref="registerForm"
        :model="state.registerForm"
        :rules="state.registerRules"
        @keyup.enter.native="handleRegister">
        <el-form-item prop="username">
          <el-input v-model="state.registerForm.username" type="text" auto-complete="off"
            placeholder="账号（2-20位）" size="large">
            <template #prefix><el-icon><User /></el-icon></template>
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input :type="state.showPwd ? 'text' : 'password'" v-model="state.registerForm.password"
            auto-complete="off" placeholder="密码（5-20位）" size="large">
            <template #prefix><el-icon><Lock /></el-icon></template>
            <template #suffix>
              <el-icon class="pwd-toggle" @click="showPwd"><Hide v-show="state.showPwd" /><View v-show="!state.showPwd" /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="confirmPassword">
          <el-input :type="state.showConfirmPwd ? 'text' : 'password'" v-model="state.registerForm.confirmPassword"
            auto-complete="off" placeholder="确认密码" size="large">
            <template #prefix><el-icon><Lock /></el-icon></template>
            <template #suffix>
              <el-icon class="pwd-toggle" @click="showConfirmPwd"><Hide v-show="state.showConfirmPwd" /><View v-show="!state.showConfirmPwd" /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item class="code-input" prop="code" v-if="state.captchaEnabled">
          <el-input v-model="state.registerForm.code" auto-complete="off" placeholder="验证码" size="large"
            @keyup.enter.native="handleRegister">
            <template #prefix><el-icon><More /></el-icon></template>
          </el-input>
          <div @click="getCode" class="code-img" v-html="state.codeUrl"></div>
        </el-form-item>

        <el-button :loading="state.loading" type="primary" size="large" class="submit-btn" @click.prevent="handleRegister">
          {{ state.loading ? '注册中...' : '注 册' }}
        </el-button>

        <div class="form-footer">
          <span>已有账号？</span>
          <router-link class="link-type" :to="'/login'">立即登录</router-link>
        </div>
      </el-form>
    </div>

    <!-- Footer -->
    <div class="page-footer">
      <span>{{ appPCFooter() }}</span>
      <span class="footer-beian" @click="toBeianAddress">备案号: {{ getBeianText() }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { getCodeImg, register } from '@/api/login';
import logoUrl from '@/assets/images/logo.png';
import { appPCFooter, appTitle, isMobile, getBeianText, toBeianAddress } from '@/utils/common';
import { encrypt } from '@/utils/jsencrypt';
import { ElMessage } from 'element-plus';
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const equalToPassword = (rule: any, value: string, callback: any) => {
  if (state.registerForm.password !== value) {
    callback(new Error('两次输入的密码不一致'));
  } else {
    callback();
  }
};

const state = reactive({
  codeUrl: '',
  registerForm: {
    username: '', password: '', confirmPassword: '', code: '', uuid: ''
  },
  showPwd: false,
  showConfirmPwd: false,
  registerRules: {
    username: [
      { required: true, trigger: 'blur', message: '请输入您的账号' },
      { min: 2, max: 20, message: '用户账号长度必须介于 2 和 20 之间', trigger: 'blur' }
    ],
    password: [
      { required: true, trigger: 'blur', message: '请输入您的密码' },
      { min: 5, max: 20, message: '用户密码长度必须介于 5 和 20 之间', trigger: 'blur' },
      { pattern: /^[^<>"'|\\]+$/, message: '不能包含非法字符：< > " \' \\\ |', trigger: 'blur' }
    ],
    confirmPassword: [
      { required: true, trigger: 'blur', message: '请再次输入您的密码' },
      { required: true, validator: equalToPassword, trigger: 'blur' }
    ],
    code: [{ required: true, trigger: 'change', message: '请输入验证码' }]
  },
  loading: false,
  captchaEnabled: true
});

const registerForm = ref();

const showPwd = () => { state.showPwd = !state.showPwd; };
const showConfirmPwd = () => { state.showConfirmPwd = !state.showConfirmPwd; };

const getCode = () => {
  getCodeImg().then(res => { state.codeUrl = (res as any).img; });
};
getCode();

const handleRegister = () => {
  registerForm.value.validate((valid: boolean) => {
    if (valid) {
      state.loading = true;
      register({
        ...state.registerForm,
        password: encrypt(state.registerForm.password),
        confirmPassword: encrypt(state.registerForm.confirmPassword)
      }).then(() => {
        state.loading = false;
        ElMessage.success('注册成功，将返回登录页！');
        router.push({ path: '/login' });
      }).catch(() => { state.loading = false; getCode(); });
    }
  });
};
</script>

<style scoped lang="scss">
$primary-color: #409eff;
$bg-color: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
$text-dark: #303133;
$text-gray: #909399;

.register {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  min-height: 100vh; background: $bg-color;
  position: relative; overflow: hidden;

  &::before, &::after {
    content: ''; position: absolute; border-radius: 50%; opacity: 0.1;
  }
  &::before {
    width: 500px; height: 500px;
    top: -150px; left: -150px;
    background: rgba(255,255,255,0.15);
  }
  &::after {
    width: 400px; height: 400px;
    bottom: -120px; right: -120px;
    background: rgba(255,255,255,0.08);
  }
}

.register-card {
  background: #fff; border-radius: 16px;
  padding: 40px 36px 24px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  z-index: 10;
  animation: slideUp 0.5s ease-out;
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.card-header {
  text-align: center; margin-bottom: 32px;
  .logo-wrap {
    display: inline-flex; align-items: center;
    cursor: pointer; margin-bottom: 8px;
  }
  .logo-img {
    width: 36px; height: 36px; margin-right: 10px; border-radius: 8px;
  }
  .title-text {
    font-size: 22px; color: $text-dark; margin: 0;
    font-weight: 700; letter-spacing: 1px;
  }
  .sub-title {
    font-size: 14px; color: $text-gray; margin: 0;
  }
}

:deep(.el-input__wrapper) {
  border-radius: 8px;
  box-shadow: 0 0 0 1px #dcdfe6 inset;
  transition: all 0.3s ease;
  &:hover { box-shadow: 0 0 0 1px $primary-color inset; }
  &.is-focus { box-shadow: 0 0 0 2px rgba($primary-color, 0.2) inset; }
}
:deep(.el-form-item) { margin-bottom: 20px; }

.submit-btn {
  width: 100%; border-radius: 8px;
  font-size: 16px; letter-spacing: 4px; height: 44px;
  transition: all 0.3s ease;
  &:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba($primary-color, 0.4); }
}

.form-footer {
  display: flex; justify-content: center; gap: 6px;
  margin-top: 18px; font-size: 13px; color: $text-gray;
  .link-type {
    color: $primary-color; text-decoration: none; transition: color 0.3s;
    &:hover { color: darken($primary-color, 10%); }
  }
}

.pwd-toggle {
  cursor: pointer; color: $text-gray; transition: color 0.3s;
  &:hover { color: $primary-color; }
}

.page-footer {
  position: fixed; bottom: 0; left: 0; width: 100%;
  display: flex; justify-content: center; gap: 20px;
  padding: 16px; color: rgba(255,255,255,0.5);
  font-size: 12px; letter-spacing: 0.5px; z-index: 10;
  .footer-beian { cursor: pointer; &:hover { color: rgba(255,255,255,0.8); } }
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
  .register-card { padding: 28px 24px 20px; margin: 0 16px; width: calc(100% - 32px)!important; }
  .card-header { .title-text { font-size: 19px; } .sub-title { font-size: 13px; } }
}
</style>