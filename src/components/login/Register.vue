<template>
  <div class="login-form">
    <input
      type="text"
      v-model="email"
      placeholder="邮箱"
      class="input-field"
    />
    <input
      type="text"
      v-model="username"
      placeholder="用户名"
      class="input-field"
    />
    <input
      type="password"
      v-model="password"
      placeholder="密码"
      class="input-field"
    />
    <input
      type="password"
      v-model="confirmPassword"
      placeholder="确认密码"
      class="input-field"
    />
    <button @click="register" class="login-button">注册</button>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
      message: '',
    };
  },
  methods: {
    async register() {
      // 验证密码是否一致
      if (this.password !== this.confirmPassword) {
        this.message = '两次输入的密码不一致,请重新输入';
        //清楚密码输入框内容
        this.password = '';
        this.confirmPassword = '';
        alert(this.message);
        return;
      }
      this.message = ''; // 清空消息
      try {
        const response = await axios.post(`${import.meta.env.VITE_SERVER_HOST}/register`, {
          email: this.email,
          username: this.username,
          password: this.password,
        });
        this.message = response.data.message; // 显示成功消息
        // console.log(response.data); // 打印成功详情
        alert(response.data.message); // 弹出成功消息
      } catch (error) {
        if (error.response) {
          // 处理返回的错误
          this.message = error.response.data.error; // 显示错误消息
          console.log(error.response.data); // 打印错误详情
          alert(error.response.data.error); // 弹出错误消息
        } else {
          this.message = '注册请求失败，请稍后重试'; // 网络错误或其他错误
        }
      }
    }
  }
};
</script>

<style scoped>
.login-form {
  display: flex;
  flex-direction: column;

}

.input-field {
  margin-bottom: 15px; /* 输入框之间的间距 */
  padding: 10px; /* 内边距 */
  border: 0; /* 不要边框 */
  background-color: #FFFFFF0D; /* 背景色 */
  border-radius: 5px; /* 圆角 */
  font-size: 16px; /* 字体大小 */
}

.input-field:focus {
  border-color: #42adef; /* 获得焦点后的边框颜色 */
  outline: none; /* 移除默认轮廓 */
}

.login-button {
  padding: 10px; /* 内边距 */
  background-color: #42adef; /* 按钮背景色 */
  color: white; /* 字体颜色 */
  border: none; /* 不要边框 */
  border-radius: 5px; /* 圆角 */
  font-size: 16px; /* 字体大小 */
  cursor: pointer; /* 鼠标悬停变化 */
}

.login-button:hover {
  background-color: #3391d8; /* 悬停时的背景色变化 */
}
</style>
