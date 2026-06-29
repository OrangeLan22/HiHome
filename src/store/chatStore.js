import { defineStore } from 'pinia';

export const useChatStore = defineStore('chat', {
  state: () => ({
    pinpa: '', // 存储聊天标题或其他相关信息
    reid: '', // 存储聊天记录的唯一标识符
    messages: [], // 存储聊天记录
  }),
  actions: {
    setPinpa(name) {
      this.pinpa = name;
    },
    setReid(reid) {
      this.reid = reid;
    },
    addMessage(message) {
      this.messages.push(message); // 将新消息添加到消息数组
    },

  },
});
