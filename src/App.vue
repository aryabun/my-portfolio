<script setup>
import PageLoader from './components/utils/PageLoader.vue';
import NavBar from './components/layouts/NavBar.vue';
import { onMounted } from 'vue'

onMounted(() => {
  document.title = "BUN Arya Portfolio"
});

</script>

<template>
  <PageLoader>
    <NavBar />
    <router-view />   
  </PageLoader>
</template>
<style></style>
