<template>
  <div>
    <button class="round-button" @click="toggleSidebar">
      <img :src="buttonImage" alt="Button Image" class="button-image" @error="buttonImage = '/images/icon/default.png'" />
    </button>
    <Sidebar :isSidebarActive="isSidebarActive" @close="toggleSidebar"></Sidebar>
  </div>
</template>

<script>

export default {
  components: {
  },
  data() {
    return {
      isSidebarActive: false,
      buttonImage:  '',
    };
  },
  created() {
    if (localStorage.getItem('imgUrl') !== "undefined" && localStorage.getItem('imgUrl')!== null && localStorage.getItem('isLoggedIn')) {
      this.buttonImage = localStorage.getItem('imgUrl');
    }else{
      this.buttonImage = '/images/icon/default.png';
    }
  },
  methods: {
    toggleSidebar() {
      this.isSidebarActive = !this.isSidebarActive;
    }
  }
};
</script>

<style>
.round-button {
  position: relative;
  width: 50px; /* 调整大小 */
  height: 50px;
  border-radius: 50%;
  border: none;
  overflow: hidden; /* 防止图片溢出 */
  background-color: rgba(255, 255, 255, 0);
  cursor: pointer;
  margin-top: 30px; /* 上边距 */
  margin-left: 30px; /* 左边距 */
  transition: all 0.3s ease; /* 平滑过渡 */
}
.round-button:hover {
  transform: scale(1.1); /* 放大按钮 */
}

.button-image {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 100%;
  max-height: 100%;
}

/* 添加图片 */
.round-button img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 图片填充整个区域 */
  transition: brightness 0.3s ease; /* 平滑过渡亮度变化 */
}
</style>