import { createRouter, createWebHistory } from "vue-router";
import { useAuth } from "../composables/useAuth";

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("../pages/Home.vue"),
    meta: { public: true, hideHeader: true },
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("../views/Login.vue"),
    meta: { hideHeader: true },
  },
  {
    path: "/operator",
    name: "OperatorDashboard",
    component: () => import("../views/OperatorDashboard.vue"),
    meta: { requiresAuth: true, role: "operator" },
  },
  {
    path: "/admin",
    name: "AdminDashboard",
    component: () => import("../views/AdminDashboard.vue"),
    meta: { requiresAuth: true, role: "admin" },
  },
  {
    path: "/admin/cards",
    name: "CardManagement",
    component: () => import("../views/CardManagement.vue"),
    meta: { requiresAuth: true, role: "admin" },
  },
  {
    path: "/virtual-card",
    name: "VirtualCardView",
    component: () => import("../views/VirtualCardView.vue"),
    meta: { public: true },
  },
  {
    path: "/check-balance",
    name: "CheckBalance",
    component: () => import("../views/CheckBalance.vue"),
    meta: { public: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation guards
router.beforeEach((to, from, next) => {
  const { isAuthenticated, userRole, authReady } = useAuth();

  // Wait for auth to be ready before checking
  if (!authReady.value) {
    // Auth still loading, allow navigation (initAuth promise will have resolved by now)
    next();
    return;
  }

  // Allow public routes
  if (to.meta.public) {
    next();
    return;
  }

  // Allow login page
  if (to.path === "/login") {
    // If already authenticated, redirect to dashboard
    if (isAuthenticated.value) {
      if (userRole.value === "admin") {
        next("/admin");
      } else if (userRole.value === "operator") {
        next("/operator");
      } else {
        next("/");
      }
    } else {
      next();
    }
    return;
  }

  // Check authentication for protected routes
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    next("/login");
    return;
  }

  // Check role-based access
  if (to.meta.role) {
    if (userRole.value !== to.meta.role) {
      // Redirect to appropriate dashboard based on role
      if (userRole.value === "admin") {
        next("/admin");
      } else if (userRole.value === "operator") {
        next("/operator");
      } else {
        next("/login");
      }
      return;
    }
  }

  next();
});

export default router;
