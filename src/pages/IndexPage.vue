<template>
  <van-cell center title="心动">
    <template #right-icon>
      <van-switch v-model="isMachModel" size="24" />
    </template>
  </van-cell>
  <UserList :user-list="userList" :loading="loading" />
</template>
<script setup lang="ts">
import {ref, watchEffect} from "vue";
import myAxios from "../plugin/myAxios";
import {Toast} from "vant";
import UserList from "../components/UserList.vue";
const userList = ref([]);
const isMachModel = ref(false);
const loading = ref(true);
/**
 * 加载数据
 */
const localData= async() =>{
  if(isMachModel.value){
    loading.value = true;
    const userListData = await myAxios.get("/user/match",{
          params:{num:8},
        }
    ).then(res=>{
      loading.value = false;
      Toast.success("请求成功");
      console.log("res.data",res.data);
      return res.data.data;
    }).catch(err=>{
      Toast.success("请求失败");
    });
    console.log("userListData",userListData);
    if (userListData) {
      userListData.forEach(user=>{
        if (user.tags){
          user.tags=JSON.parse(user.tags)
        }
      })
      userList.value = userListData;
    }

  }else {
    const userListData = await myAxios.get("/user/recommend",{
          params:{pageSize:10,pageNum:1},
        }
    ).then(res=>{
      loading.value = false;
      Toast.success("请求成功");
      console.log("res.data",res.data);
      return res.data.data;
    }).catch(err=>{
      Toast.success("请求失败");
    });
    console.log("userListData",userListData);
    if (userListData) {
      userListData.forEach(user=>{
        if (user.tags){
          user.tags=JSON.parse(user.tags)
        }
      })
      userList.value = userListData;
    }
  }
}
watchEffect(()=>{
  localData();
})
</script>

<style scoped>

</style>