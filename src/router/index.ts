import { createRouter,createWebHistory } from 'vue-router'
import Home from '@/components/Home.vue'
import Manage from '@/components/Manage.vue'
import Login from '@/components/Login.vue'
import Register from '@/components/Register.vue'
import ReportForms from '@/components/ReportForms.vue'
import store from '@/stores'
import StockControl from '@/components/StockControl.vue'
import SalesAnalysis from '@/components/SalesAnalysis.vue'
import SalesLabelAnalysis from '@/components/SalesLabelAnalysis.vue'
import Svawd from '@/components/Svawd.vue'
import UserAudit from '@/components/UserAudit.vue'
// import UserManagement from '../components/UserManagement'

/***
 * 静态路由加载：
 *  即先import组件
 *  然后再路由中的component选项中使用
 *
 * 延迟路由加载：
 *  不先import组件
 *  再component中引入 component:() => import('')
 *  这种可以按需加载组件，只有路由到这个组件时，服务器才会加载
 */

const routes = [
  {
    path:'/',
    name:'/',
    component:Login
  },
  {
    path:'/manage',
    name:'Manage',
    component:Manage,
    redirect:'/manage/home',
    children:[
      {
        path:'/manage/home',
        name:'主页',
        component:Home
      },
      {
        path:'/manage/ReportForms',
        name:'今日售货数据',
        component:ReportForms
      },
      {
        path:'/manage/StockControl',
        name:'售货数据管理',
        component:StockControl
      },
      {
        path:'/manage/SalesAnalysis',
        name:'销售额分析',
        component:SalesAnalysis
      },
      {
        path:'/manage/SalesLabelAnalysis',
        name:'销售标签分析',
        component:SalesLabelAnalysis
      },
      {
        path:'/manage/Svawd',
        name:'预测销售与对比',
        component:Svawd
      },
      {
        path:'/manage/UserAudit',
        name:'用户审核',
        component:UserAudit
      },
      // {
      //     path:'/usermanagement',
      //     name:'用户管理',
      //     component:UserManagement
      // },
    ]
  },
  {
    path:'/register',
    name:'Register',
    component:Register
  }
]

const routerHistory = createWebHistory()
const routers = createRouter({
  history:routerHistory,
  routes:routes
})



//路由守卫
routers.beforeEach((to: any, from: any, next: any) => {
  console.log("to、from、next：",to, from, next);
  localStorage.setItem("currentPathName",String(to.name ?? to.path))  //设置当前的路由名称，为了在Header组件中去使用
  store.commit("setPath")    //触发store的数据更新
  next();
});

export default routers
