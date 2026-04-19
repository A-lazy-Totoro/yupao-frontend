<template>
  <van-skeleton title avatar row="3" :loading="loading" v-for="user in userList">
    <van-card
              :desc="user.profile"
              :title="user.userName+' ('+user.planetID+')'"
              :thumb="user.avatarUrl"
    >
      <template #tags>
        <van-tag v-for="tag in user.tags" plain type="danger" style="margin: 10px 5px">{{tag}}</van-tag>
      </template>
      <template #footer>
        <van-button size="mini">联系我</van-button>
      </template>
    </van-card>
    <!-- 搜索提示 -->
    <van-empty v-if="!userList||userList.length<1"  image="search" description="未搜索到相关用户" />

  </van-skeleton>

</template>

<script setup lang="ts">
import {UserType} from "../model/user";
import {PropType} from "vue";

// interface UserListType {
//   userList:UserType[] ;
// }
const props = defineProps({
  loading: Boolean,
  userList:Object as PropType<UserType>,
});
</script>

<style scoped>

</style>