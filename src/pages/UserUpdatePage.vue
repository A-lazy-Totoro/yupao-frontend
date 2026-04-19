<template>
  <div id="user">
    <template v-if="user">
      <van-cell title="ID" is-link :value="user.id"/>
      <van-cell title="昵称" is-link :value="user.userName"
                @click="toEdit('昵称','userName',user.userName)"/>
      <van-cell title="账户名" is-link :value="user.userAccount"/>
      <van-cell title="头像" is-link @click="toEdit('头像','avatarUrl',user.avatarUrl)">
        <van-image style="height: 48px" :src="user.avatarUrl"/>
      </van-cell>
      <van-cell title="性别" is-link :value="user.gender===0?'男':'女'"
                @click="toEdit('性别','gender',user.gender)"/>
      <van-cell title="电话" is-link :value="user.phone"
                @click="toEdit('电话','phone',user.phone)"/>
      <van-cell title="邮箱" is-link :value="user.email"
                @click="toEdit('邮箱','email',user.email)"/>
      <van-cell title="创建时间" is-link :value="user.createTime"/>
      <van-cell title="用户角色" is-link :value="user.userRole"/>
      <van-cell title="星球编号" is-link :value="user.planetID"/>
      <van-cell title="标签" is-link
                @click="toEdit('标签','email',user.tags)">
          <van-tag v-for="tag in JSON.parse(user.tags)" plain type="danger" style="margin-left: 5px">{{tag}}</van-tag>
      </van-cell>>
    </template>
  </div>
</template>
<script setup lang="ts">
import {onMounted, ref} from "vue";
import myAxios from "../plugin/myAxios";
import {useRouter} from "vue-router";
import {getCurrentUser} from "../service/getCurrentUser";

const router = useRouter();
const user = ref()
onMounted(async () => {
  user.value = await getCurrentUser();
  // const res = await myAxios.get("/user/current");
  // console.log(res);
  // if (res.data.code == 0) {
  //   user.value = res.data.data;
  // }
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