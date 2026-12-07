<template>
  <el-scrollbar>
    <el-menu :default-openeds="['1', '3']" style="overflow-x: hidden;"
             background-color="rgb(48,65,86)"
             text-color="#fff"
             active-text-color="#FFA500"
             :collapse-transition="false"
             :collapse="isCollapse"
             router
    >
      <!-- 使用router数据，下面的el-menu-item组件会根据index数据跳转相应的路由 -->
      <div class="left_side">
        <img src="../assets/logo.png" alt="">
        <b v-show="!isCollapse">售货分析平台</b>
      </div>
      <!-- collapse属性控制收缩 -->
      <el-menu-item index="/manage">
        <template #title>
          <el-icon><House /></el-icon>
          <span>主页</span>
        </template>
      </el-menu-item>
      <el-sub-menu index="1">
        <template #title>
          <el-icon><List /></el-icon>
          <span>商品报表</span>
        </template>
        <el-menu-item-group>
          <el-menu-item index="/manage/reportforms"><el-icon><DocumentAdd /></el-icon>今日售货数据</el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>
      <el-sub-menu index="2">
        <template #title>
          <el-icon><Management /></el-icon>
          <span>商品信息管理</span>
        </template>
        <el-menu-item-group>
          <el-menu-item index="/manage/stockcontrol"><el-icon><Collection /></el-icon>售货数据管理</el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>
      <el-sub-menu index="3">
        <template #title>
          <el-icon><Histogram /></el-icon>
          <span>销量分析</span>
        </template>
        <el-menu-item-group>
          <el-menu-item index="/manage/salesanalysis"><el-icon><Finished /></el-icon>销售额分析</el-menu-item>
          <el-menu-item index="/manage/saleslabelanalysis"><el-icon><PieChart /></el-icon>销售量分析</el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>
      <el-sub-menu index="4">
        <template #title>
          <el-icon><TrendCharts /></el-icon>
          <span>销量预测</span>
        </template>
        <el-menu-item-group>
          <el-menu-item index="/manage/svawd"><el-icon><DataLine /></el-icon>销量预测与对比</el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>
      <el-sub-menu index="5">
        <template #title>
          <el-icon><TrendCharts /></el-icon>
          <span>系统管理</span>
        </template>
        <el-menu-item-group>
          <el-menu-item index="/manage/useraudit"><el-icon><CollectionTag /></el-icon>用户审核</el-menu-item>
        </el-menu-item-group>

      </el-sub-menu>
    </el-menu>
  </el-scrollbar>
</template>

<script>
let props = defineProps({
  isCollapse: {
    type: Boolean,
    required: true
  },
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.layout-container-demo .el-aside {
  color: var(--el-text-color-primary);
  background: var(--el-color-primary-light-8);

}
.layout-container-demo .el-menu {
  border-right: none;

}
.left_side{
  height:60px;
  line-height: 60px;
  text-align:center;
  color: white;
}
.left_side img{
  width: 20px;
  height:20px;
  position: relative;
  top:5px;
  margin-right: 5px;
}
</style>
