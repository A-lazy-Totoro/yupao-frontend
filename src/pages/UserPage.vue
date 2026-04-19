<template>
  <div id="user">
    <template v-if="user">
      <van-cell title="当前用户" :value="user?.userName"/>
      <van-cell title="修改信息" is-link to="/user/update" />
      <van-cell title="我创建的队伍" is-link to="/user/team/create" />
      <van-cell title="我加入的队伍" is-link to="/user/team/join" />
    </template>
  </div>
</template>
<script setup lang="ts">
import {onMounted, ref} from "vue";
import myAxios from "../plugin/myAxios";
import {useRoute, useRouter} from "vue-router";
import {getCurrentUser} from "../service/getCurrentUser";

const router = useRouter();
const route = useRoute();
const user = ref()
onMounted(async () => {
  user.value = await getCurrentUser();
})
const toEdit = (title: string, editKey: string, editValue: any) => {
  router.push({
    path: "/user/edit",
    query: {
      editKey:editKey,
      editValue:editValue,
      title:title
    }
  });
}
// const user = ref({
//   id: 2,
//   userName: '小张',
//   userAccount: '12345',
//   avatarUrl: 'https://img.xintp.com/c2022/02/28/gyhgdktwylg.jpg',
//   gender: 0,
//   phone: '123456789',
//   email: '12345@qq.com',
//   createTime: '2000-12-21',
//   userRole: '普通用户',
//   planetID: '123456',
//   tags: ['大二', '男'],
//
// });
</script>

<style scoped>

</style>