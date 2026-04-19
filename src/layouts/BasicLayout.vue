<template>
  <div id="basicLayout">
    <van-nav-bar
        :title="title"
        left-arrow
        @click-left="onClickLeft"
        @click-right="onClickRight"
    >
      <template #right>
        <van-icon name="search" size="18"/>
      </template>
    </van-nav-bar>
    <div id="content">
      <router-view/>
    </div>

    <van-tabbar route  @change="onChange">
      <van-tabbar-item to="/" icon="home-o" name="主页" >主页</van-tabbar-item>
      <van-tabbar-item to="/team" icon="friends-o" name="队伍" >队伍</van-tabbar-item>
      <van-tabbar-item to="/user" icon="setting-o" name="个人" >个人页</van-tabbar-item>
    </van-tabbar>
  </div>
</template>
<script setup lang="ts">
import {Toast} from "vant";
import 'vant/es/toast/style/index';
import {useRoute, useRouter} from "vue-router";
import {ref} from "vue";
import routes from "../config/routes";
const router = useRouter();
const route = useRoute();
const onClickLeft = () => {router.back()};
const onClickRight = () => {router.push("/search")};
const onChange = (index:any) => Toast(`${index}`);
const DEFAULT_TITLE = "伙伴匹配";
const title=ref(DEFAULT_TITLE);
router.beforeEach((to, from) => {
  const toPath  = to.path;
  const route =  routes.find(route=>{
    return route.path === toPath;
  })
  console.log(route?.path);
  title.value = route?.title??DEFAULT_TITLE;
})
</script>

<style scoped>
#content{
  padding-bottom: 50px;
}
</style>