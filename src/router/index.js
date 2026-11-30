import { createRouter, createWebHistory } from 'vue-router'
import VirusesView from "@/views/VirusesView.vue";
import ShopView from "@/views/ShopView.vue";
import ShopHome from "@/views/ShopHome.vue";
import ShopLogin from "@/views/ShopLogin.vue";
import ShopBuy from "@/views/ShopBuy.vue";
import ShopOrders from "@/views/ShopOrders.vue";
import ShopPay from "@/views/ShopPay.vue";



const routes = [
  {
    path: '/shop',
    name: 'shop',
    component: ShopView,
    children: [
      {
        path: 'home', // reviens a /shop/home
        alias: '',
        name: 'shophome',
        components: { shopmain: ShopHome }
      },
      {
        path: 'login',
        name: 'shoplogin',
        components: { shopmain: ShopLogin }
      },
      {
        path: 'buy',
        name: 'shopbuy',
        components: { shopmain: ShopBuy }
      },
      {
        path: 'orders',
        name: 'shoporders',
        components: { shopmain: ShopOrders }
      },
      {
        path: 'pay/:orderId',
        name: 'shoppay',
        components: { shopmain: ShopPay },
        props: { shopmain: route => ({ orderUuid: route.params.orderId }) }
      },
    ]
  },
  { path: '/bank/account', name: 'bankaccount', component: () => import('@/views/BankAccountView.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
