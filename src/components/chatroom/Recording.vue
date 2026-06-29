<template>
  <div class="master">
    <div class="header">
      <h2 class="title">{{ chatStore.pinpa }}</h2> <!-- 显示 Pinia 存储的值 -->
    </div>
    <div class="line"></div>
    <div class="bg">
      <div class="chat" ref="chat">
        <!-- 使用 v-html 可以直接插入 HTML -->
      </div>
      <div class="textResizer" @mousedown="startResize"></div>
      <div class="editor" ref="editor">
        <div class="editor-content">
          <textarea type="text" class="input" v-model="inputText"></textarea>
          <button
            :class="inputText ? 'btn' : 'btn disabled'"
            :disabled="!inputText"
            @click="sendMessage"
          >
            发送
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useChatStore } from '../../store/chatStore.js';
export default {
  data() {
    return {
      inputText: '', // 输入框内容
      chatContent: '', // 用于存储 HTML 格式的聊天记录
    };
  },
  setup() {
    const chatStore = useChatStore(); // 加载 Pinia Store


    return {
      chatStore, // 将 store 返回到模板中
    };
  },
  created() {
    // 连接 WebSocket 服务器
    this.socket = new WebSocket('ws://localhost:9990'); // 修正为 ws://
    this.socket.onopen = () => {
      console.log('WebSocket 已连接');
      const userId = localStorage.getItem('id');  // 获取用户 ID
      this.socket.send(JSON.stringify({ type: 'identity', id: userId })); // 发送身份信息
    };

    this.socket.onmessage = (event) => { // 接收 WebSocket 数据
      const data = JSON.parse(event.data);
      console.log('接收到的数据:', data);

      const chatStore = useChatStore(); // 获取 store（pinia）
      chatStore.addMessage(data); // 向 store 添加消息

      if (data.type === 'msg') {
        const message = {
          from: data.from,
          text: data.text,
          time: data.time,
          avatar: `http://localhost:9990/public/image/user/${data.from}.jpg` || '../../../public/images/icon/default.png' // 用户头像的默认值
        };

        // 更新聊天内容
        this.updateChatContent(message);
      }
    };

    this.socket.onerror = () => {
      console.log('WebSocket 连接出错');
    };

    this.socket.onclose = () => {
      console.log('WebSocket 已关闭');
    };
  },
  methods: {
    startResize(event) {
      this.startY = event.clientY; // 鼠标按下时的Y坐标
      this.startChatHeight = this.$refs.chat.clientHeight; // 记录聊天记录的高度

      document.addEventListener('mousemove', this.resize); // 绑定鼠标移动事件
      document.addEventListener('mouseup', this.stopResize); // 绑定鼠标松开事件
    },
    resize(event) {
      const diffY = event.clientY - this.startY; // 鼠标移动的距离
      const newHeight = this.startChatHeight + diffY; // 计算新的高度
      const chat = this.$refs.chat; // 获取 chat 元素

      chat.style.height = newHeight + 'px'; // 更新调整聊天记录高度
    },
    stopResize() {
      document.removeEventListener('mousemove', this.resize); // 解绑鼠标移动事件
      document.removeEventListener('mouseup', this.stopResize); // 解绑鼠标松开事件
    },
    updateChatContent(message) {
      // 判断消息是否是来自当前用户
      const isCurrentUser = message.from === localStorage.getItem('id');

      // 使用 innerHTML 格式化消息
      this.chatContent += `
        <div class="message ${isCurrentUser ? 'mine' : ''}">
          <img src="${message.avatar}" alt="头像" class="avatar">
          <div class="bubble">
            <div class="bubble-content">
              <span class="message-time ${isCurrentUser ? 'right-align' : ''}">${message.time}</span>
              <span class="message-text">${message.text}</span>
            </div>
          </div>
        </div>
      `;


      // 使用 innerHTML 将聊天内容插入
      this.$refs.chat.innerHTML = this.chatContent;
    },
    sendMessage() {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) { // 判断 WebSocket 连接状态
        const content = this.inputText; // 获取输入框内容
        const userId = localStorage.getItem('id'); // 获取用户 ID
        const userAvatar = localStorage.getItem('imgUrl') || 'user-avatar.png'; // 从 localStorage 获取用户头像

        // 更新聊天内容，显示用户发送的消息
        this.updateChatContent({
          from: userId,
          text: content,
          time: new Date().toLocaleString('zh-CN', { // 修改为带年月日的格式
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false, // 24小时制
          }), // 示例时间
          avatar: userAvatar // 使用从 localStorage 获取的头像
        });

        this.inputText = ''; // 清空输入框

        // 发送消息，包含 UID 和内容
        this.socket.send(JSON.stringify({
          type: 'msg',
          from: userId,
          to: this.chatStore.reid,
          text: content,
        }));
      } else {
        console.error('WebSocket 未连接，无法发送消息');
      }
    }
  }
};
</script>

<style scoped>
.master {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 10px;
}
.line {
  height: 1px;
  background-color: #dadada;
  margin: 10px -10px;
}
.header {
  text-align: center;
  height: 50px;
  line-height: 50px;
}
.title {
  color: #333;
  font-size: 22px;
  font-weight: bold;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bg {
  display: flex;
  flex-direction: column;
  height: calc(100% - 70px);
}

.chat {
  overflow: auto;
  height: 75%;
  min-height: 10%;
  transition: all 0s ease;
}
.textResizer {
  height: 2px;
  width: 100%;
  margin-top: 10px;
  margin-bottom: 10px;
  background-color: #dadada;
  cursor: ns-resize;
  z-index: 999;
}
.editor {
  flex: 1;
  display: flex;
  transition: all 0s ease;
}
.editor-content {
  display: flex;
  height: 100%;
  width: 100%;
}
.input {
  flex: 1;
  height: 100%;
  padding: 10px;
  margin-right: 10px;
  border: none;
  outline: none;
  font-size: 20px;
  background-color: rgba(240, 240, 240, 0.9);
  border-radius: 5px;
  resize: none;
  color: #333;
  font-family: 'Arial', sans-serif;
}
.btn {
  padding: 10px 20px;
  height: 40px;
  margin-right: 10px;
  background-color: #3f9dfd;
  color: white;
  border: none;
  outline: none;
  cursor: pointer;
  border-radius: 2px;
}
.btn.disabled {
  background-color: rgba(63, 157, 253, 0.5);
  color: #ebeef1;
  cursor: not-allowed;
}

/* 新增样式 */
.message {
  display: flex;
  align-items: flex-start;
  margin-bottom: 10px;
}
.message.mine {
  flex-direction: row-reverse; /* 反转消息方向 */
  position: relative; /* 定位到当前用户消息 */

}
.message.mine .bubble {
  background-color: #3f9dfd; /* 当前用户消息气泡颜色 */
}

.message.mine .avatar {
  margin-left: 10px;
  margin-right: 20px; /* 左对齐头像 */
}

.message.mine .message-time {
  color: #e1e1e1; /* 当前用户消息时间为白色 */
}
.message.mine .message-text {
  color: white; /* 当前用户消息文本为白色 */
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 10px;
  margin-left: 20px;
}
.bubble {
  background-color: #ffffff;
  border-radius: 10px;
  padding: 10px;
  max-width: calc(100% - 140px );
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.bubble-content {
  display: flex;
  flex-direction: column;
}
.message-time {
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 2px;
  width: 100%; /* 占满整个宽度以便右对齐 */
  color: #999;
}
.right-align {
  text-align: right;
}
.message-from {
  font-weight: bold;
}
.message-text {
  margin-top: 5px;
  color: #333;
  word-wrap: break-word; /* 允许长单词换行 */
}

</style>
