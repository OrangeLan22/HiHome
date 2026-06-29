<template>
  <div class="login">
    <div class="img">
      <BackgroundImage />
    </div>
    <div class="login-container">
      <div class="title">
        <img src="../../../public/images/icon/favicon.ico" class="logo" alt="logo" />
        <h1>HiHome账号</h1>
      </div>
      <div class="tab">
        <div class="tab-buttons">
          <button
            :class="{ active: activeButton === 1 }"
            tabindex="1"
            @click="navigateTo('Login',1)"
          >
            登录
          </button>
          <button
            :class="{ active: activeButton === 2 }"
            tabindex="2"
            @click="navigateTo('Register',2)"
          >
            注册
          </button>
          <button
            :class="{ active: activeButton === 3 }"
            tabindex="3"
            @click="navigateTo('ForgotPassword',3)"
          >
            重置密码
          </button>
        </div>
      </div>
      <div class="form">
        <component :is="currentComponent" />
      </div>
    </div>
  </div>
</template>

<script>
import BackgroundImage from "./LoginBackground.vue";
import Login from "../../components/login/Login.vue";
import Register from "../../components/login/Register.vue";
import ForgotPassword from "../../components/login/ForgotPassword.vue";

export default {
  components: { BackgroundImage,Login,Register,ForgotPassword },
  data() {
    return {
      activeButton: 1,    // 当前激活的按钮
      currentComponent: 'Login', // 初始显示的组件
    };
  },
  methods: {
    navigateTo(cName, buttonNumber) {
      this.activeButton = buttonNumber; // 设置当前激活的按钮
      this.currentComponent = cName;   // 设置当前显示的组件
    },
  }
};
</script>

<style scoped> sp
.img {
  position: relative; /* 确保内容在背景之上 */
  z-index: 1; /* 提升内容层级 */
  text-align: center; /* 使内容居中 */
}

.login-container {
  overflow: auto; /* 允许滚动 */
  position: absolute; /* 绝对定位 */
  top: 50%; /* 垂直居中 */
  left: 50%; /* 水平居中 */
  transform: translate(-50%, -50%); /* 缩放 */
  width: 400px ; /* 宽度 */
  height: 550px ; /* 高度 */
  background-color: #282828; /* 背景色 */
  border-radius: 10px; /* 圆角 */
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3); /* 阴影 */
  padding: 20px; /* 内边距 */
  z-index: 2; /* 提升层级 */
}
.title {
  text-align: center; /* 居中 */
  margin-top: 20px; /* 顶部间距 */
  margin-bottom: 20px; /* 底部间距 */
}
h1 {
  font-size: 30px; /* 字体大小 */
  font-weight: bold; /* 加粗 */
  color: #ffffff; /* 颜色 */
}
.logo {
  width: 70px; /* 宽度 */
  height: 70px; /* 高度 */
}

.tab {
  margin-top: 20px; /* 顶部间距 */
  margin-bottom: 20px; /* 底部间距 */
  text-align: center; /* 居中 */
  position: absolute; /* 绝对定位 */
  left: 50%; /* 水平居中 */
  transform: translate(-50%, -50%); /* 缩放 */
  background-color: #1E1E1E; /* 背景色 */
  border-radius: 10px; /* 圆角 */
  z-index: 2; /* 提升层级 */

}
.tab-buttons {
  display: flex;
  gap: 10px; /* 按钮之间的间隔 */
  margin: 5px; /* 间距 */


  button {
    white-space: nowrap; /* 防止按钮内容换行 */
    overflow: hidden; /* 隐藏溢出内容 */
    text-overflow: ellipsis; /* 省略号 */
    width: 100%; /* 宽度 */
    height: 32px; /* 高度 */
    padding: 10px 20px; /* 内边距 */
    border-radius: 5px; /* 圆角 */
    border: none; /* 无边框 */
    background-color: rgba(30, 30, 30, 0); /* 默认颜色 */
    color: #fff; /* 文字颜色 */
    display: flex; /* 使用 Flexbox */
    align-items: center; /* 垂直居中 */
    justify-content: center; /* 水平居中 */
    font-size: 16px; /* 字体大小 */
    font-weight: bold; /* 加粗 */
    cursor: pointer; /* 鼠标样式 */
    transition: background-color 0.3s ease, color 0.3s ease; /* 渐变效果 */
  }
  .active {
    background-color:  #282828; /* 激活时颜色 */
    color: #42adef; /* 激活时文字颜色 */
  }
}


.form {
  margin-top: 50px; /* 顶部间距 */
  margin-bottom: 20px; /* 底部间距 */
  text-align: center; /* 居中 */
  position: absolute; /* 绝对定位 */
  left: 50%; /* 水平居中 */
  transform: translate(-50%, 0%); /* 缩放 */
  width: 80%; /* 宽度 */
  padding: 20px; /* 内边距 */
}

</style>