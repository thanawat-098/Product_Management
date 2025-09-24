import { createRouter, createWebHistory } from "vue-router";
import Categories from "../views/Categories.vue";
import Products from "../views/Products.vue";

const routes = [
  { path: "/categories", component: Categories },
  { path: "/products", component: Products },
  { path: "/", redirect: "/products" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
