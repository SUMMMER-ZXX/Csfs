import { createStore } from "vuex";

// 创建一个新的 store 实例
//vuex的配置
//其他组件使用$store.state.name
const store = createStore({
  state() {
    return {
      name: '小米King',
      currentPathName:'',
      user:{}
    }
  },mutations:{
    setPath(state){
      state.currentPathName = localStorage.getItem("currentPathName")
      state.user = JSON.parse(localStorage.getItem("user"))
    },
  }
})

export default store
