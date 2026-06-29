<template>
  <transition name="slide-left">
    <div class="sidebar" v-if="isSidebarActive">
      <!--返回图标-->
      <!-- <image class="button" style="background-image: url('/images/icon/exit.png');" @click="closeSidebar" /> -->
      <image class="button" style="background-image: url('../../public/images/icon/exit.png');" @click="closeSidebar" />
      <div class="guid">
        <div class="list">
          <!--用户信息-->
          <div class="user-card" @click = "toLogin">
            <img :src="imgUrl" alt="User Avatar" class="avatar" @error="imgUrl = '/images/icon/default.png'">
            <!-- 用户名 -->
            <div class="info-text">
              <div v-if="isLoggedIn" :class="getUsernameClass()">{{ username }}</div>
              <div class="username" v-else>
                点此登录 >
              </div>
              <!-- 用户ID -->
              <div class="user-id" v-if="isLoggedIn">
                UID {{ isLoggedIn ? id : 'NULL' }}
              </div>
            </div>
          </div>
          <!--聊天室-->
          <div class="card" @click = "toChatRoom">
            聊天室
          </div>
          <div class="card" @click = "toForum">
            科普
          </div>
          <div class="card">
            论坛
          </div>
        </div>
        <div class="loginOut" v-if="isLoggedIn">
          <button class="out-button" @click="logout">
            退出登录
          </button>
        </div>
      </div>
    </div>

  </transition>
</template>

<script>

import { ElNotification } from "element-plus";
import axios from "axios";

export default {
  props: ['isSidebarActive'],
  data() {
    return {
      username: '',
      id: '',
      isLoggedIn: false,
      imgUrl: localStorage.getItem('imgUrl') || '/images/icon/default.png',
      defaultImgUrl: '/images/icon/default.png',
      token: '',
      type: '',
    }
  },
  created() {
    // 定时发送请求获取服务器连接状态
    setTimeout(() => {
      this.fetchServerConnect();
    }, 2000);

    //检查 localStorage 是否有用户信息
    const username = localStorage.getItem('username');
    const id = localStorage.getItem('id');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const token = localStorage.getItem('token');
    const type = localStorage.getItem('type');

    // 如果有token，发送请求验证token是否有效
    if (token && isLoggedIn === 'true') {
      this.verifyToken(token);
    } else {  // 如果没有token，清除用户信息
      this.clearLocalStorage();
    }

    // 如果有用户信息，则设置组件的状态
    if (isLoggedIn === 'true') {
      this.username = username;
      this.id = id;
      this.isLoggedIn = true;
      this.token = token;
      this.type = type;
    }
  },
  methods: {
    fetchServerConnect() {  // 发送请求获取服务器连接状态
      axios.get(`${import.meta.env.VITE_SERVER_HOST}/api/serverConnect`)
       .then(response => {
          if (response.data.status === 'success') {
            console.log('服务器连接正常');
          }
        })
       .catch(error => {
         setTimeout(() => {
           console.log('请求发生错误:', error);
           ElNotification({
             title: '错误',
             message: '无法连接至服务器',
             type: 'error',
             duration: 0,
             position: 'bottom-right',
           });
         }, 5000);
        });
    },
    closeSidebar() {  // 关闭侧边栏
      this.$emit('close');
    },
    getUsernameClass() {  // 根据用户类型设置用户名样式
      return this.type === 'admin' ? 'admin-username' : 'username'; // 根据用户类型设置用户名样式
    },
    toLogin() {  // 跳转到登录页面
      if (!this.isLoggedIn) {
      // 在当前页面打开登录页面
      window.location.href = '../../login.html';
      }
    },
    toForum() {  // 跳转到论坛页面
      // 在新页面打开论坛页面
      window.open('../../forum.html', '_blank');
    },
    toChatRoom() {  // 跳转到聊天室页面
      // 在新页面打开聊天室页面
      window.open('../../chat.html', '_blank');
    },
    async verifyToken(token) {  // 验证 token
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER_HOST}/protected`, {   // 发送请求验证 token
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          if (data.message === '验证成功') {
            console.log('Token 验证成功');
          } else {
            this.clearLocalStorage();
          }
        } else {
          this.clearLocalStorage(); // Token 无效时清除信息
          console.log('Token 验证失败');
          window.location.href = '/';
        }
      } catch (error) {
        console.log('请求发生错误:', error);
        this.clearLocalStorage(); // 捕获错误时也清除信息
        window.location.href = '/';
      }
    },
    clearLocalStorage() {
      // 清除 localStorage 中的用户信息
      localStorage.removeItem('username');
      localStorage.removeItem('id');
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('token');
      localStorage.removeItem('type');
      localStorage.removeItem('imgUrl');


      // 重置组件状态
      this.username = '';
      this.id = '';
      this.isLoggedIn = false;
      this.token = '';
      this.type = '';
      this.imgUrl = '/images/icon/default.png';
    },
    logout() {  // 退出登录
      // 清除 localStorage 中的用户信息
      this.clearLocalStorage();
      // 重定向到登录页面
      window.location.href = '/';
    },
  },
};
</script>

<style scoped>

.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.3s ease;
}

.slide-left-enter-from,
.slide-left-leave-to {
  transform: translateX(-100%);
}

.admin-username {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: darkorange;
  font-weight: bold;
  top: 10px;
  font-size: 1.5rem;
}

.list {
  flex-direction: column;
  overflow-y: auto;
  margin-top: 1rem;
}

.guid {
  height: 100%;
  overflow: auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.user-card {
  display: flex;
  align-items: center;  /* 垂直居中 */
  padding: 10px;
  background-color: #ffffff33 ;
  border-radius: 10px;
  margin: 20px;
  max-width: 100%; /* 设定最大宽度 */
  overflow: hidden; /* 隐藏超出的内容 */
  transform: scale(1);
  transition:
    backdrop-filter 0.3s,
    transform 0.3s;
  &:hover {
    transform: scale(1.03);
    background-color: #00000020;
  }
  &:active {
    transform: scale(0.98);
  }
}

.card {
  display: flex;
  align-items: center;
  padding: 10px;
  background-color: #ffffff33 ;
  border-radius: 10px;
  margin: 20px 20px 20px;
  max-width: 100%; /* 设定最大宽度 */
  overflow: hidden; /* 隐藏超出的内容 */
  transform: scale(1);
  transition:
    backdrop-filter 0.3s,
    transform 0.3s;
  &:hover {
    transform: scale(1.03);
    background-color: #00000020;
  }
  &:active {
    transform: scale(0.98);
  }
}

.info-text {
  margin: 5px;
}

.avatar {
  width: 100px;
  height: 100px;
  padding: 10px;
  border-radius: 50%;
  margin-right: 10px;
}

.username {
  font-weight: bold;
  top: 10px;
  font-size: 1.5rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-id {
  position: relative;
  bottom: -10px; /* 调整位置以适应布局 */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar {
  position: fixed;
  display: flex;
  flex-direction: column;
  top: 0;
  bottom: 0;
  left: 0;
  width: auto;
  min-width: 400px;
  background-color: rgba(147, 147, 147, 0.4);
  backdrop-filter: blur(10px);
  box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.3);
  /* border-top-right-radius: 20px;
  border-bottom-right-radius: 20px; */
  padding: 1rem;
  overflow-y: hidden;

}

.button {
  width: 30px;      /* 图片宽度 */
  height: 30px;     /* 图片高度 */
  background-size: cover; /* 使图片填充整个按钮区域 */
  background-repeat: no-repeat; /* 防止图片重复出现 */
  background-position: center; /* 背景图片定位到中心 */
  border: none;        /* 移除边框 */
  outline: none;       /* 移除焦点时的轮廓 */
  position: relative;
  left: 20px;         /* 左边距 */
}

.loginOut {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  bottom: 20px;    /* 靠下对齐 */
}

.out-button {
  background-color: rgba(255, 255, 255, 0.15);
  color: #fff;
  border: none;
  border-radius: 5px;
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  &:hover {  /* 鼠标悬停时 */
    background-color: #ff555c;
  }
}

</style>

<style>
/* error提示 */
.el-notification.right {
  background-color: #F56C6C;
  right: 50px;
  border: none;
  width: auto;
}
.el-notification__title {
  color: #fff !important;
}
</style>