<template>
  <div class="dict-dialog-container-warp">
    <XDialog :title="state.title" v-model="open" :before-close="handleClose" :size="isMobile ? '90vw' : '40vw'" :style="{ width: isMobile ? '90vw' : '50vw' }">
      <el-form :model="state.form" ref="formRef" :rules="rules" label-width="140px" :inline="true">
        <el-row :gutter="20">
          <el-col>
            <el-form-item label="用户名称：" prop="name" style="width: 100%">
              <el-input type="text" style="width: 80%" clearable v-model="state.form.name" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col>
            <el-form-item label="打赏金额：" prop="money" style="width: 100%">
              <el-input type="text" style="width: 80%" clearable v-model="state.form.money" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col>
            <el-form-item label="文字头像：" prop="avatar" style="width: 100%">
              <el-input type="text" style="width: 80%" clearable v-model="state.form.avatar" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col>
            <el-form-item label="网址：" prop="url" style="width: 100%">
              <el-input type="text" style="width: 80%" clearable v-model="state.form.url" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col>
            <el-form-item label="简介：" prop="profile" style="width: 100%">
              <el-input type="textarea" rows="4" style="width: 80%" clearable v-model="state.form.profile" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <span>
          <el-button @click="handleClose">取消</el-button>
          <el-button type="primary" @click="handleSubmit">确认</el-button>
        </span>
      </template>
    </XDialog>
  </div>
</template>

<script lang="ts" setup>
import { addDonate, updateDonate } from '@/api/donate';
import { ElMessage, ElMessageBox } from 'element-plus';
import { reactive, ref } from 'vue';

const props = defineProps({
  isMobile: {
    type: Boolean,
    default: false
  },

  refreshCallBack: Function
});

let formRef = ref(null);
let open = ref(false);
const state = reactive({
  title: '新增',
  type: 'add',
  typeList: [],
  form: {
    id: '',
    name: '',
    profile: '',
    url: '',
    avatar: '',
    money: ''
  }
});

const rules = {
  name: [{ required: true, message: '请输入', trigger: 'blur' }],
  money: [{ required: true, message: '请输入', trigger: 'blur' }],
  avatar: [{ required: true, message: '请输入', trigger: 'blur' }]
};

// 关闭弹窗
const handleClose = () => {
  state.form = {
    name: '',
    profile: '',
    url: '',
    avatar: '',
    money: ''
  };
  open.value = false;
};

// 新增
const add = () => {
  let params = {
    ...state.form
  };
  addDonate(params).then(res => {
    ElMessage.success('新增成功');
    handleClose();
    props.refreshCallBack && props.refreshCallBack();
  });
};

// 修改
const edit = () => {
  let params = {
    ...state.form
  };
  updateDonate(params).then(() => {
    ElMessage.success('修改成功');
    handleClose();
    props.refreshCallBack && props.refreshCallBack();
  });
};

// 提交
const handleSubmit = () => {
  let tipText = state.type === 'add' ? '确认新增嘛？' : '确认修改嘛？';
  (formRef.value as any).validate((valid: any) => {
    if (valid) {
      ElMessageBox.confirm(tipText, '提示').then(() => {
        state.type === 'add' ? add() : edit();
      });
    }
  });
};

// 打开弹窗
const showDialog = row => {
  if (!row) {
    state.title = '新增';
    state.type = 'add';
    state.form = {
      id: '',
      name: '',
      profile: '',
      url: '',
      avatar: '',
      money: ''
    };
  } else {
    state.title = '修改';
    state.type = 'edit';
    state.form = Object.assign({}, row);
  }
  open.value = true;
};

defineExpose({
  open,
  showDialog
});
</script>

<style lang="scss" scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
