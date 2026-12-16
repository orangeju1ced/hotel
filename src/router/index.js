import AddBookingView from "@/screens/AddBookingView.vue";
import AddManagerView from "@/screens/AddManagerView.vue";
import AddPriceView from "@/screens/AddPriceView.vue";
import BookingView from "@/screens/BookingView.vue";
import CategoryView from "@/screens/CategoryView.vue";
import HomeView from "@/screens/HomeView.vue";
import LoginView from "@/screens/LoginView.vue";
import ManageView from "@/screens/ManageView.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            name: "index",
            path: "/",
            component: HomeView
        },
        {
            name: "login",
            path: "/login",
            component: LoginView
        },
        {
            name: "booking",
            path: "/booking/:id",
            component: BookingView
        },
        {
            name: "manage",
            path: "/manage",
            component: ManageView
        },
        {
            name: "category",
            path: "/category/:id",
            component: CategoryView
        },
        {
            name: "add-booking",
            path: "/new",
            component: AddBookingView
        },
        {
            name: "add-manager",
            path: "/hire",
            component: AddManagerView
        },
        {
            name: "add-price",
            path: "/price",
            component: AddPriceView
        }
    ]
})

export default router