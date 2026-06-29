<template>
  <div class="background-image">
    <div class="blurred-bg">
    </div>
  </div>
</template>

<script>
export default {
  name: 'BackgroundImage',
}
</script>

<style scoped>
.background-image {
  position: fixed; /* 固定在页面的背景 */
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('https://www.yangshangzhen.com/bing/wallpaper'); /* 背景图片 来自必应每日壁纸 */
  background-size: cover; /* 确保背景图片覆盖整个容器 */
  background-position: center; /* 居中展示图片 */
}

.blurred-bg {
  position: absolute; /* 绝对定位 */
  top: -10px;
  left: -10px;
  right: -10px;
  bottom: -10px;  /* 设置成0会有白边 */
  background-color: rgba(0, 0, 0, 0.3); /* 背景颜色为半透明 */
  backdrop-filter: blur(7px); /* 高斯模糊效果 */
  filter: blur(5px); /* 模糊效果 */
  z-index: -1; /* 确保背景在最底层 */
}
</style>
