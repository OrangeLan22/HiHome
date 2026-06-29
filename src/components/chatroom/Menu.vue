<template>
  <div class="toolbar">
    <div class="menu">
      <img :src="personalImg" alt=" " class="img" @error="personalImg = '/images/icon/default.png'" />
    </div>
    <div class="fun-list">
      <button
        :class="{ active: activeButton === 1 }"
        tabindex="1"
        @click="componentTo('msgList',1)"
      >
        <img
          :src="activeButton === 1 ? imgMsgOn : imgMsg"
          alt="Button Image"
          class="icon"
          style="transform: translate(-50%, -47%);"
        />  <!-- 因为这个图标不是上下对称的，所以调整了下位置，保证视觉效果居中 -->
      </button>
      <button
        :class="{ active: activeButton === 2 }"
        tabindex="2"
        @click="componentTo('contacts',2)"
      >
        <img
          :src="activeButton === 2 ? imgContactsOn : imgContacts"
          alt="Button Image"
          class="icon"
        />
      </button>
      <button
        :class="{ active: activeButton === 3 }"
        tabindex="3"
        @click="componentTo('personal',3)"
        >
        <img
          :src="activeButton === 3 ? imgPersonalOn : imgPersonal"
          alt="Button Image"
          class="icon"
        />
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "cMenu",
  data() {
    return {
      // 个人头像
      personalImg: localStorage.getItem('imgUrl') || '/images/icon/default.png',

      //未激活的按钮图标
      imgMsg : '/images/icon/chat/message.png',
      imgContacts : '/images/icon/chat/contact.png',
      imgPersonal: '/images/icon/chat/user.png',
      //激活的按钮图标
      imgMsgOn : '/images/icon/chat/messageOn.png',
      imgContactsOn : '/images/icon/chat/contactOn.png',
      imgPersonalOn: '/images/icon/chat/userOn.png',


      activeButton: 1,  // 默认显示第一个按钮
    };
  },
  methods: {
    componentTo(componentName, number) {
      this.$emit('changeComponent', componentName, number); // 触发事件，传递组件名称
      this.activeButton = number; // 切换按钮样式
    },
  },
};

</script>

<style scoped>
.toolbar {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column; /* 设置为纵向排列 */
  align-items: center; /* 让内容垂直居中 */

}
.menu {
  padding: 10px;
  text-align: center;
  display: flex;
  flex-direction: column; /* 设置为纵向排列 */
  align-items: center; /* 使内容水平居中 */
}

.img {
  width: 50px;
  height: 50px;
  display: block;
  border-radius: 50%; /* 设置圆角 */
  margin: 15px auto 20px;
}

.fun-list {
  display: flex;
  flex-direction: column; /* 让按钮纵向排列 */
  align-items: center; /* 使按钮水平居中 */
}

button {
  position: relative;
  width: 30px;
  height: 30px;
  margin: 25px 0; /* 添加按钮之间的间距 */
  padding: 20px 20px; /* 设置按钮的内边距和外边距 */
  border: none; /* 去掉按钮的边框 */
  border-radius: 50%; /* 设置按钮的圆角 */
  background-color: rgba(255, 255, 255, 0);  /* 设置按钮的背景色 */
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}

.active {
  background-color: rgba(255, 255, 255, 0);  /* 当前激活的按钮的背景色 */
}
.icon {
  position: absolute;
  margin: 0;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;

}


</style>
