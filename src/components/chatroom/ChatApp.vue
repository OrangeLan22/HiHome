<template>
<div class="div">
  <div class="menu">
    <cMenu @changeComponent="changeComponent" />
  </div>
  <div class="main">
    <cMain :activeComponent="activeComponent" />
  </div>
</div>
</template>

<script>
import cMenu from './Menu.vue'
import cMain from './Main.vue'

export default {
  name: 'FullPageDiv',
  components: {
    cMenu,
    cMain
  },
  data() {
    return {
      activeComponent: 'msgList'
    }
  },
  created() {
    const isLoggedIn = localStorage.getItem('isLoggedIn'); // 从 localStorage 获取值
    if (isLoggedIn !== 'true') {
      alert('您尚未登录，请先登录。'); // 弹窗提示
      window.location.href = '/login.html';
    }
    else {
      console.log('用户验证通过');
    }
  },
  methods: {
    changeComponent(componentName) {
      this.activeComponent = componentName; // 更新当前组件
    }
  },
}
</script>

<style scoped>
body, html {
  margin: 0;
  padding: 0;
  height: 100%;
}

.div {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center; /* 让内容水平居中 */
  align-items: center; /* 让内容垂直居中 */
}

.menu {
  position: absolute;
  top: 0;
  left: 0;
  background: #2e2e2e;
  width: 100px; /* 菜单宽度 */
  height: 100%;
  display: flex;
}
.main {
  width: 100%;
  height: 100%;
  display: flex;

}
</style>
