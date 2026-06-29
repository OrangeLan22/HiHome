<template>
  <div class="img">
    <BackgroundImage />
  </div>
  <div class="n-main">
    <div class="cs-bg"></div>
    <h2 class="h-title">HiHome</h2>
    <el-tabs v-model="activeName" class="tabs">
      <el-tab-pane label="科普" name="first">
        <depression v-if="activeName === 'first'" />
      </el-tab-pane>
      <el-tab-pane label="帮助" name="second">
        <help v-if="activeName === 'second'" />
      </el-tab-pane>
      <el-tab-pane label="资源" name="third">
        <resource v-if="activeName === 'third'" />
      </el-tab-pane>
      <el-tab-pane label="联系我们" name="fourth">
        <contact v-if="activeName === 'fourth'" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script lang="ts" setup>
import depression from './DepressionInfo.vue';
import help from './Help.vue';
import resource from './Resources.vue';
import contact from './Contact.vue';
import BackgroundImage from '../login/LoginBackground.vue';

import { ref, onMounted } from 'vue';
import { ElMessageBox } from 'element-plus';

const activeName = ref('first');


onMounted(() => {
  setTimeout(() => {
    ElMessageBox({
      customClass: 'custom-class', // 自定义弹窗样式
      title: '你为什么会来到这里',
      message: '我们注意到您的好友可能存在抑郁症或有患抑郁症的风险，希望您能更好地了解他们，并提供帮助。这里是我们提供的一些资源，希望能帮到您。',
      confirmButtonText: '确 定',
      cancelButtonText: '取 消',
      type: 'info', // 弹窗类型
      }).then(() => {
      console.log('确认按钮被点击');
    }).catch(() => {
      console.log('取消按钮被点击');
    });
  }, 2);
});
</script>

<style scoped>
body {
  margin: 0; /* 去掉外边距 */
  font-family: Arial, sans-serif; /* 设置字体 */
}

.h-title {
  display: flex; /* 使用Flexbox布局 */
  margin-left: 20px; /* 左侧外边距 */
  margin-top: 20px; /* 顶部外边距 */
  position: absolute;
  color: #ffffff; /* 标题颜色 */
  font-size: 40px; /* 字体大小 */
  font-weight: 600; /* 字体粗细 */
}

.tabs {
  position: absolute;
  margin-top: 40px; /* 顶部外边距 */
}

:deep(.el-tabs__nav-scroll) {
  position: relative;
  width: 100vw; /* 宽度 */
  display: flex; /* 使用Flexbox布局 */
  justify-content: flex-end; /* 居中 */
}

:deep(.el-tabs__nav.is-top) {
  position: relative;
  margin-right: 20px;
}

:deep(.el-tabs__item.is-top) {
  position: relative;
  color: #ffffff; /* 字体颜色 */
  font-size: 20px; /* 字体大小 */
  font-weight: 600; /* 字体粗细 */
}

:deep(.el-tabs__header.is-top) {
  position: relative;
  margin-bottom: 0; /* 底部外边距 */
}

.img {
  position: relative; /* 确保内容在背景之上 */
  z-index: 0; /* 提升内容层级 */
  text-align: center; /* 使内容居中 */
}

.cs-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background-color: #282828;
  z-index: 0; /* 降低背景层级 */
}
</style>

<style >
.el-message-box {
  background-color: #333333 !important;
  color: #ffffff !important;
  border-radius: 10px !important;
  box-shadow: 0 0 10px #333333 !important;
  border: none !important;
}

.el-message-box__title {
  font-size: 20px !important;
  font-weight: 600 !important;
}
.el-overlay-message-box {
  background-color: rgba(0, 0, 0, 0.6);
}
</style>
