<template>
<div id="teamPage">
  <van-search v-model="searchText " placeholder="搜索队伍"   @search="onSearch"/>
<TeamList :team-list="teamList"/>
</div>
</template>
<script setup lang="ts">

import TeamList from "../components/TeamList.vue";
import {onMounted, ref} from "vue";
import myAxios from "../plugin/myAxios";
import {Toast} from "vant";
const teamList = ref([]);
const listTeam = async (val='') => {
  const res= await myAxios.get("/team/list/my/create",
      {params:{
          searchText:val,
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
</script>


<style scoped>

</style>