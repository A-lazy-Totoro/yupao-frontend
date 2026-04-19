<template>
  <UserList :user-list="userList"/>
</template>
<script setup lang="ts">
import {onMounted, ref} from "vue";
import myAxios from "../plugin/myAxios";
import {useRoute} from "vue-router";
import UserList from "../components/UserList.vue";
import qs from "qs";
import {Toast} from "vant";
const route=useRoute();
const {tagNameList} = route.query;
const userList = ref([]);

onMounted( async ()=>{
    const userListData = await myAxios.get("/user/search/tags",{
      params:{tagNameList:tagNameList},
      paramsSerializer: params => {
        return qs.stringify(params, {
          indices: false})
      }}
    ).then(res=>{
      Toast.success("请求成功");
      return !res.data.data&&res.data;
    }).catch(err=>{
      Toast.success("请求失败");
    });
  if (userListData) {
    userListData.forEach(user=>{
      if (user.tags){
        user.tags=JSON.parse(user.tags)
      }
    })
      userList.value = userListData;
    }
});

// const mock = ref({
//   id:12345,
//   userName:"小张",
//   userAccount:"12345",
//   avatarUrl:"https://b0.bdstatic.com/ugc/fhGrxTdAp7xBeZTePKNCFQd92e1a458ccd3a7c16f0c7f6d5213276.jpg",
//   gender:0,
//   phone:"12345678",
//   email:"123456@qq.com",
//   createTime:"2020-2-2",
//   userRole:"普通用户",
//   planetID:12345,
//   tags:["大一","男"],
//   profile:"小白兔白又白，阿巴巴阿巴阿巴阿巴阿巴"
// })

</script>

<style scoped>

</style>