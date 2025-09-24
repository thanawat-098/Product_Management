<template>
  <div id="app">
    <nav>
      <router-link to="/products">สินค้า</router-link> |
      <router-link to="/categories">หมวดหมู่</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>

<style>
nav {
  padding: 10px;
}
nav a {
  margin-right: 10px;
  text-decoration: none;
  color: blue;
}
nav a.router-link-active {
  font-weight: bold;
}
</style>
