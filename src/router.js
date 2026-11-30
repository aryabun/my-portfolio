import { createWebHistory, createRouter } from "vue-router"


const links = [
    {
        path: "/",
        name: "Home",
        component: () => import("./views/HomeView.vue")
    },
    {
        path: "/my-work/bill-split",
        name: "Bill Split",
        component: () => import("./views/my-work/BillSplitView.vue")
    },


]

const router = createRouter({
    history: createWebHistory(),
    routes: links,
    scrollBehavior(to, from, savedPosition) {
        // back/forward button: restore where they were
        if (savedPosition) return savedPosition

        // explicit hash link like /#about-me: scroll to that section
        if (to.hash) {
            return { el: to.hash, behavior: "smooth" }
        }

        // everything else (including returning to "/"): go to top
        return { top: 0 }
    },
})

// Returning to home from another page: drop any leftover hash
router.beforeEach((to, from) => {
    if (to.path === "/" && to.hash && from.path !== "/") {
        return { path: "/", hash: "", replace: true }
    }
})

export default router