<template>
  <div class="main">
    <div class="toolbar1" id="toolbar1">
      <div class="list">
        <component :is="activeComponent" />
      </div>
    </div>
    <div class="resizer" id="resizer"></div>
    <div class="toolbar2" id="toolbar2">
      <div class="recording">
        <recording />
      </div>
    </div>
  </div>
</template>

<script>
import msgList from './pages/MsgList.vue'
import contacts from './pages/Contacts.vue'
import personal from './pages/Personal.vue'
import recording from './Recording.vue'

export default {
  name: "cMenu",
  components: {
    msgList,
    contacts,
    personal,
    recording
  },
  props: {
    activeComponent: {
      type: String,
      default: "msgList",
      required: true
    }
  },
  methods: {
    initResize() {  // 初始化宽度调整
      const resizer = document.getElementById('resizer'); // 获取宽度调整元素
      const toolbar1 = document.getElementById('toolbar1'); // 获取toolbar1元素
      const toolbar2 = document.getElementById('toolbar2'); // 获取toolbar2元素

      resizer.addEventListener('mousedown', (event) => {  // 鼠标按下时触发
        event.preventDefault(); // 防止文本选择等其他操作

        const startX = event.clientX; // 鼠标按下时的坐标
        const initialWidth = toolbar1.offsetWidth; // 存储初始宽度

        const onMouseMove = (event) => {
          const newWidth = initialWidth + (event.clientX - startX); // 计算新的宽度
          toolbar1.style.width = `${newWidth}px`; // 计算toolbar1的新宽度
          toolbar2.style.width = `${window.innerWidth - newWidth }px`; // 计算toolbar2的新宽度
        };

        const onMouseUp = () => {
          document.removeEventListener('mousemove', onMouseMove); // 鼠标松开时移除mousemove事件
          document.removeEventListener('mouseup', onMouseUp); // 鼠标松开时移除mouseup事件
        };

        document.addEventListener('mousemove', onMouseMove);  // 鼠标移动时触发mousemove事件
        document.addEventListener('mouseup', onMouseUp);  // 鼠标松开时触发mouseup事件

      });
    }
  },
  mounted() {
    this.initResize();  // 初始化宽度调整
  }
}
</script>


<style scoped>

.main {
  height: 100%;
  width: 100%;
  display: flex;
}
.list {
  position: relative;
  top: 0;
  right: 0;
  height: 100%;
  width: 100%;;       /* 设置宽度 */
}

.recording {
  position: relative;
  top: 0;
  right: 0;
  height: 100%;
  width: calc(100% - 100px);
}
.toolbar1 {
  transition: all 0s ease;
  position: relative;
  left: 100px;
  height: 100%;
  width: 30%;
  display: flex;
  flex-direction: column;
  min-width: 20%; /* 设置最小宽度 */
  background-color: #e3e2e2;
}
.toolbar2 {
  transition: all 0s ease;
  position: relative;
  left: 100px;
  height: 100%;
  width: calc(100% - 100px); /* 计算剩余高度 */
  min-width: 50%;
  display: flex;
  background-color: #f3f3f3;
}

.resizer {
  height: 100%;
  left: 100px;
  position: relative;
  width: 2px;
  background-color: #dadada;
  cursor: ew-resize; /* 鼠标样式 */
  z-index: 999;
}

</style>