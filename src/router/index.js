import { createRouter, createWebHistory } from "vue-router";
import XeMay from "@/components/XeMay.vue";
import Home from "@/components/Home.vue";
import About from "@/components/About.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/home",
      name: "home",
      component: Home,
    },
    {
      path: "/about",
      name: "about",
      component: About,
    },
    {
      path: "/xemay",
      name: "xemay",
      component: XeMay,
    },
  ],
});

export default router;