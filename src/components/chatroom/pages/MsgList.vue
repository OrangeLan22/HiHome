<template>
  <div class="chat-list">
    <input
      v-model="searchQuery"
      placeholder="搜索"
      class="search"
    />
    <div class="main-list">
      <div
        v-for="chat in filteredChats"
        :key="chat.reid"
        class="chat-item"
        :class="{ active: chat.isActive }"
        @mouseover="chat.showTime = true"
        @mouseleave="chat.showTime = false"
        @click="toggleActive(chat)"
      >
        <img :src="chat.avatar" alt="" class="listImg" />
        <div class="chat-info">
          <div class="chat-name-time">
            <span class="chat-name">{{ chat.name }}</span>
            <span class="chat-time" v-if="chat.showTime">{{ chat.time }}</span>
          </div>
          <div class="chat-last-message">{{ chat.lastMessage }}</div>
        </div>
      </div>
    </div>
    <div class="chat-input">
      <input type="text" placeholder="输入UID" v-model="uid"/>
      <button @click="testServer()">创建</button>
    </div>
  </div>
</template>

<script>
import { ref, watch, computed } from 'vue';
import { useChatStore } from '../../../store/chatStore.js';
import axios from "axios";

export default {
  setup() {
    const chatStore = useChatStore();
    const searchQuery = ref('');
    const uid = ref(''); // 创建一个 ref 变量来存储输入的 UID
    const chats = ref([ ]);

    // 监听 messages 数组的变化
    watch(
      () => chatStore.messages,
      (newMessages) => {
        if (newMessages.length > 0) {
          const lastMessage = newMessages[newMessages.length - 1];

          if (lastMessage) {
            const formattedLastMessage = `From: ${lastMessage.from}, Text: ${lastMessage.text}, Time: ${lastMessage.time}, Type: ${lastMessage.type}`;
            console.log('最新消息:', formattedLastMessage);
            // 更新最新消息
            chats.value.forEach(chat => {
              if (chat.reid === lastMessage.from) {
                chat.lastMessage = lastMessage.text;
                chat.time = lastMessage.time;
              }
            });

            // 判断 chats 是否有该用户，没有则添加
            const hasUser = chats.value.some(chat => chat.reid === lastMessage.from);
            console.log('hasUser:', hasUser);
            if (!hasUser) {
              const from = lastMessage.from;
              const url = `http://localhost:9990/api/IdName?from=${encodeURIComponent(from)}`;
              axios.get(url)
               .then(response => {
                  console.log('响应数据:', response.data);
                  const username = response.data.username;
                  console.log('用户名:', username);
                  chats.value.push({
                   name: username,
                   reid: lastMessage.from,
                   avatar: `http://localhost:9990/public/image/user/${lastMessage.from}.jpg`,
                   lastMessage: lastMessage.text,
                   time: lastMessage.time,
                   isActive: false,
                   showTime: false,
                 });

                })
               .catch(error => {
                  console.error('请求出错:', error);
                });
            }
          }
        }
      },
      { deep: true }
    );

    const filteredChats = computed(() =>
      chats.value.filter(chat => chat.name.includes(searchQuery.value))
    );

    const testServer = async () => {
      console.log('PINIA ', chatStore.messages);

      // 检查 chats 中是否已存在该用户
      const hasUser = chats.value.some(chat => chat.reid === uid.value);
      console.log('hasUser:', hasUser);

      if (!hasUser && uid.value) { // 如果没有找到用户且 UID 不为空
        // 获取用户名
        const url = `http://localhost:9990/api/IdName?from=${encodeURIComponent(uid.value)}`;
        try {
          const response = await axios.get(url);
          const username = response.data.username;
          console.log('用户名:', username);
          chats.value.push({
            name: username,
            reid: uid.value,
            avatar: `http://localhost:9990/public/image/user/${uid.value}.jpg`,
            lastMessage: '',
            time: '',
            isActive: false,
            showTime: false,
          });
          console.log('用户已添加:', username);
        } catch (error) {
          console.error('请求出错:', error);
        }
      }
    };

    const toggleActive = (chat) => {
      chats.value.forEach(c => {
        c.isActive = false;
      });
      chat.isActive = true;

      chatStore.setPinpa(chat.name);
      chatStore.setReid(chat.reid);
      console.log('pinpa:', chatStore.pinpa, 'reid:', chatStore.reid);
    };

    return {
      searchQuery,
      chats,
      uid, // 将 uid 返回以便模板中使用
      filteredChats,
      testServer,
      toggleActive,
    };
  },
};
</script>

<style>
.chat-list {
  position: absolute;
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 10px;
}
.main-list {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  max-height: calc(100vh - 65px);
}

.search {
  flex: 1;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 5px;
  font-size: 13px;
  color: #333;
  border: 0;
  background-color: #f5f5f5;
}
.search:focus {
  border: 0;
  outline: none;
  color: #333;
}

.chat-item {
  position: relative;
  display: flex;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
}

.chat-item:hover {
  background-color: #cfcfcf;
  border-radius: 5px;
}
.chat-item.active {
  background-color: #cfcfcf;  /* 激活状态的颜色 */
  border-radius: 5px;
}

.listImg {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  margin-right: 15px;
}

.chat-info {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.chat-name-time {
  display: flex;
  overflow: hidden;
  text-overflow: ellipsis;  /* 防止文本溢出 */
  white-space: nowrap;  /* 防止文本溢出 */
  justify-content: space-between;  /* 两端对齐 */
}

.chat-name {
  display: flex;
  font-weight: bold;
  margin-bottom: 3px;
  color: #000000;
}

.chat-time {
  display: flex;
  right: 0;
  color: gray;
  font-size: 12px;
}

.chat-last-message {
  display: flex;
  width: 100%;
  color: #666;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-input {
  display: flex;
  flex-direction: column;
  margin-top: 20px;

}

.chat-input input {
  flex: 1;
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 5px;
  border: 0;
  font-size: 13px;
  color: #333;
}

.chat-input button {
  padding: 10px;
  border-radius: 5px;
  border: 0;
  background-color: #4CAF50;
  color: #fff;
  font-size: 13px;
  cursor: pointer;
}
</style>
