<template>
  <div class="top-container">
    <ToggleButton />
  </div>
</template>

<script setup>

import ToggleButton from '../../components/ToggleButton.vue';
</script>


<style scoped>
.top-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 10%;
  z-index: 3;
}
</style>