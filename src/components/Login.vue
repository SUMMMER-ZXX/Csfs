<template>
  <div id="Login">
    <el-form :rules="rules">
      <h1 style="margin-bottom:20px;">登 录</h1>

      <input type="text" placeholder="用户名" required v-model="username" @focus="errormessage = false">
      <input type="password" placeholder="密码" required v-model="password" @focus="errormessage = false">
      <el-form-item>
        <el-button type="primary" round style="width:100px;" @click="login">登录</el-button>
      </el-form-item>

      <p class="error" v-show="errormessage">用户名或密码不正确</p>
      <p style="margin-top:20px;">还没有账户？ <router-link to='/register'>注册</router-link></p>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import request from '@/utils/request.ts'
import { ElMessage } from 'element-plus'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter();

let errormessage = ref(false);  //错误信息展示
let username = ref();
let password = ref();
let rules = ref({
  username: [
    { require: true, message: "请输入用户名", trigger: 'blur' },
    { min: 3, max: 5, message: '长度3到5个字符', trigger: 'blur' }
  ]
});
function log() {
  console.log("hello")
}
function login(){
  localStorage.clear();
  request.get('http://localhost:9090/user/login', {
    params: {
      username: username.value,
      password: password.value
    }
  })
    .then((res: any) => {
      console.log("res: ", res)
      if (res.code == 200) {
        // request
        localStorage.setItem("user", JSON.stringify(res.user))
        ElMessage({   //消息弹窗的配置
          type: 'success',
          message: '登录成功',
          duration: 1500
        })
        router.push({ name: '今日售货数据' });
      } else {
        errormessage.value = true
        ElMessage({   //消息弹窗的配置
          type: 'warning',
          message: '登录失败',
          duration: 1500
        })
      }
    })
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
/* 设置页面背景 */
/* body {
  background: #e0e0e0;
} */
/* 设置登录表单样式 */
form {
  background-image: linear-gradient(to right top, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.7));
  position: relative;
  width: 22%;
  height: 350px;
  box-shadow: 0 5px 15px rgba(20, 20, 20, 0.8);
  border-radius: 50px;
  align-items: center;
  top: 200px;
  display: flex;
  justify-content: center;
  align-content: center;
  flex-direction: column;
}

/* 设置输入框样式 */
input[type="text"],
input[type="password"] {
  padding: 10px;
  width: 85%;
  border: none;
  border-radius: 15px;
  margin-top: 10px;
  margin-bottom: 20px;
  box-sizing: border-box;
}

/* 设置错误信息样式 */
p.error {
  color: red;
}

/* 设置注册链接样式 */
a {
  color: #000;
  text-decoration: none;
}

:root {
  font-size: 15px;
}

html {
  height: 100%;
}

#Login {
  display: flex;
  align-content: center;
  justify-content: center;
  width: 100%;
  position: fixed;
  height: 100%;
  margin: 0;
  min-height: 100vh;
  background: color #e493d0;
  background-image:
    radial-gradient(closest-side, rgba(235, 105, 78, 1), rgba(235, 105, 78, 0)),
    radial-gradient(closest-side, rgba(234, 11, 168, 1), rgba(243, 11, 164, 0)),
    radial-gradient(closest-side, rgba(254, 234, 131, 1), rgba(254, 234, 131, 0)),
    radial-gradient(closest-side, rgba(170, 142, 245, 1), rgba(170, 142, 245, 0)),
    radial-gradient(closest-side, rgba(248, 192, 147, 1), rgba(248, 192, 147, 0));
  background-size:
    130vmax 130vmax,
    80vmax 80vmax,
    90vmax 90vmax,
    110vmax 110vmax,
    90vmax 90vmax;
  background-position:
    -80vmax -80vmax,
    60vmax -30vmax,
    10vmax 10vmax,
    -30vmax -10vmax,
    50vmax 50vmax;
  background-repeat: no-repeat;
  animation: 10s movement linear infinite;
}

body::after {
  content: '';
  display: block;
  /* position:fixed; */
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  backdrop-filter: blur(10px);

}

@keyframes movement {

  0%,
  100% {
    background-size:
      130vmax 130vmax,
      80vmax 80vmax,
      90vmax 90vmax,
      110vmax 110vmax,
      90vmax 90vmax;
    background-position:
      -80vmax -80vmax,
      60vmax -30vmax,
      10vmax 10vmax,
      -30vmax -10vmax,
      50vmax 50vmax;
  }

  25% {
    background-size:
      100vmax 100vmax,
      90vmax 90vmax,
      100vmax 100vmax,
      90vmax 90vmax,
      60vmax 60vmax;
    background-position:
      -60vmax -90vmax,
      50vmax -40vmax,
      0vmax -20vmax,
      -40vmax -20vmax,
      40vmax 60vmax;
  }

  50% {
    background-size:
      80vmax 80vmax,
      110vmax 110vmax,
      80vmax 80vmax,
      60vmax 60vmax,
      80vmax 80vmax;
    background-position:
      -50vmax -70vmax,
      40vmax -30vmax,
      10vmax 0vmax,
      20vmax 10vmax,
      30vmax 70vmax;
  }

  75% {
    background-size:
      90vmax 90vmax,
      90vmax 90vmax,
      100vmax 100vmax,
      90vmax 90vmax,
      70vmax 70vmax;
    background-position:
      -50vmax -40vmax,
      50vmax -30vmax,
      20vmax 0vmax,
      -10vmax 10vmax,
      40vmax 60vmax;
  }
}
</style>
