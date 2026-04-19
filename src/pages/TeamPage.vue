<template>
<div id="teamPage">
  <van-search v-model="searchText " placeholder="搜索队伍"   @search="onSearch"/>
  <van-button icon="plus" type="primary" round
              style="position: fixed;
              bottom: 100px;
              right: 10px;
              z-index: 999;
              "
              to="/team/add"/>
  <van-tabs v-model:active="active"  @change="doChange">
    <van-tab title="公开" name="public"/>
    <van-tab title="加密" name="scret" />
  </van-tabs>
  <TeamList :team-list="teamList"/>
</div>
</template>
<script setup lang="ts">

import TeamList from "../components/TeamList.vue";
import {onMounted, ref} from "vue";
import myAxios from "../plugin/myAxios";
import {Toast} from "vant";
const teamList = ref([]);
const active = ref("public");
const listTeam = async (val='',status=0) => {
  if(active.value=="scret"){
    status=2;
  }
  const res= await myAxios.get("/team/list",
      {params:{
          searchText:val,
          status:status,
    }});
  if(res.data?.code === 0){
    console.log(res.data.data);
    teamList.value=res.data.data;

  }else {
    Toast.fail("加载队伍失败，请刷新重试")
  }
}
onMounted(() => {listTeam()}
  )
const  searchText = ref("");
const onSearch = (val:string) =>{listTeam(val)};
const doChange = () =>{listTeam()};
</script>


<style scoped>

</style>