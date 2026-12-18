import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./shell/HotelShell.vue";
import HomeView from "./screens/guest/Welcome.vue";
import CategoriesView from "./screens/guest/RoomList.vue";
import BookingCreateView from "./screens/guest/NewRequest.vue";
import BookingView from "./screens/guest/RequestStatus.vue";
import LoginView from "./screens/staff/Access.vue";
import ManageView from "./screens/staff/Workspace.vue";
import AddManagerView from "./screens/staff/TeamForm.vue";
import AddPriceView from "./screens/staff/RateForm.vue";
import CategoryView from "./screens/guest/RoomInfo.vue";
import NotFoundView from "./screens/shared/MissingPage.vue";
import { hasSession } from "./links/account.js";
import "./design/site.css";

const routes = [
  { path: "/", component: HomeView },
  { path: "/categories", component: CategoriesView },
  { path: "/category/:id", component: CategoryView },
  { path: "/add-booking", component: BookingCreateView },
  { path: "/booking/:code?", name: "booking", component: BookingView },
  { path: "/login", component: LoginView },
  { path: "/manage", component: ManageView, meta: { requiresAuth: true } },
  {
    path: "/add-manager",
    component: AddManagerView,
    meta: { requiresAuth: true },
  },
  { path: "/add-price", component: AddPriceView, meta: { requiresAuth: true } },
  { path: "/:pathMatch(.*)*", component: NotFoundView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  const signedIn = hasSession();
  if (to.meta.requiresAuth && !signedIn) return "/login";
  if (to.path === "/login" && signedIn) return "/manage";
});

createApp(App).use(router).mount("#app");
