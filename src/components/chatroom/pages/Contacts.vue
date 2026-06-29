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
        :key="chat.id"
        class="chat-item"
      >
        <img :src="chat.avatar" alt="" class="listImg" />
        <div class="chat-info">
          <div class="chat-name-time">
            <span class="chat-name">{{ chat.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchQuery: '',
      chats: [
        { id: 1, name: '开发者账户', avatar: 'http://localhost:9990/public/image/user/00000000001.jpg', userId: '00000000001' },
        { id: 2, name: 'TEST' , avatar: ' http://localhost:9990/public/image/user/00000000002.jpg', userId: '00000000002' },
        { id: 3, name: 'TEST2' , avatar: 'http://localhost:9990/public/image/user/00000000003.jpg', userId: '00000000003' },
      ],
    };
  },
  computed: {
    filteredChats() {
      // 根据搜索查询过滤聊天
      return this.chats.filter(chat =>
        chat.name.includes(this.searchQuery)
      );
    }
  },
  methods: {
    fetchChats() {
      // 使用 Fetch API 从服务器获取聊天数据
      fetch('https://api.example.com/chats')
        .then(response => response.json())
        .then(data => {
          this.chats = data;
        })
        .catch(error => {
          console.error('Error fetching chats:', error);
        });
    }
  },
  mounted() {
    // 组件挂载后获取数据
    this.fetchChats();
  }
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
  flex: 1;  /* 填充剩余空间 */
  /* margin-right: -10px; */
  overflow-y: auto; /* 允许滚动条 */
  overflow-x: hidden; /* 禁止横向滚动 */
  max-height: calc(100vh - 65px); /* 最大高度为页面高度减去头部高度 */
}

.search {
  flex: 1;
  display: flex;
  position: relative;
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

.listImg {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  margin-right: 15px;
}

.chat-info {
  position: relative;
  display: flex;
  flex-direction: column; /* 垂直排列 */
  flex: 1;
}

.chat-name-time {
  display: flex;
  position: relative;
  overflow: hidden; /* 防止文本溢出 */
  text-overflow: ellipsis; /* 文本溢出时显示省略号 */
  white-space: nowrap; /* 防止文本换行 */
  justify-content: space-between; /* 两端对齐 */
}

.chat-name {
  display: flex;
  font-weight: bold;
  margin-bottom: 3px;
  color: #000000;
}

.chat-time {
  display: flex;
  position: relative;
  color: gray;
  font-size: 12px;
}

.chat-last-message {
  display: flex;
  position: relative;
  width: 100%;
  color: #666;
  font-size: 14px;
  white-space: nowrap; /* 防止文本换行 */
  overflow: hidden; /* 文本溢出时隐藏 */
  text-overflow: ellipsis; /* 文本溢出时显示省略号 */
}
</style>
