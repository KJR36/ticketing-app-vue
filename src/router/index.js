import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import LoginView from "../views/LoginView.vue";
import SignupView from "../views/SignupView.vue";
import DashboardView from "../views/DashboardView.vue";
import TicketsView from "../views/TicketsView.vue";


const routes = [
    {
        path: "/",
        name: "home",
        component: HomeView,

    },
    {
        path: "/login",
        name: "login",
        component: () => import("../views/LoginView.vue"),
    },
    {
        path: "/signup",
        name: "signup",
        component: () => import("../views/SignupView.vue"),
    },
    {
        path: "/dashboard",
        name: "Dashboard",
        component: () => import("../views/DashboardView.vue"),
    },
    {
        path: "/tickets",
        name: "Tickets",
        component: () => import("../views/TicketsView.vue"),
    },

];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

export default router;
