<template>
  <div class="login-form">
    <input
      type="text"
      v-model="email"
      placeholder="邮箱"
      class="input-field"
    />
    <input
      type="password"
      v-model="password"
      placeholder="密码"
      class="input-field"
    />
    <button @click="login" class="login-button">登录</button>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      email: '',
      password: '',
      error: '',
      success: '',
      imgUrl: ''
    };
  },
  methods: {
    // 发起登录请求
      async login() {
        this.error = '';
        this.success = '';
        try {         // 发送axios请求
          const response = await axios.post(`${import.meta.env.VITE_SERVER_HOST}/login`, {
            email: this.email,
            password: this.password
            });
          this.success = response.data.message;
          alert(response.data.message);
          //保存登录信息
          localStorage.setItem('username', response.data.username);
          localStorage.setItem('id', response.data.id);
          localStorage.setItem('isLoggedIn', response.data.isLoggedIn);
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('type', response.data.type);
          localStorage.setItem('imgUrl', response.data.imgUrl);

          // console.log(response.data.imgUrl);    // 打印图片地址
          // 跳转到主页
          window.location.href = '/';

        } catch (error) {
          this.error = error.response.data.error;
          alert(error.response.data.error);
        }
      }
  },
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
