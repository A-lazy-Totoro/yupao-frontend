<template>
<div id="userEdit">
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
          v-model="editUser.editValue"
          :label="editUser.title"
      />
    </van-cell-group>
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit">
        提交
      </van-button>
    </div>
  </van-form>

</div>
</template>

<script setup lang="ts">
import {useRoute, useRouter} from "vue-router";
import myAxios from "../plugin/myAxios";
import {getCurrentUser} from "../service/getCurrentUser";
import {Toast} from "vant";
import {ref} from "vue";
const router = useRouter();
const route = useRoute();
const editUser =ref({
  title: route.query.title,
  editKey:route.query.editKey,
  editValue: route.query.editValue,
})
const onSubmit =async () => {
  const  currentUser = await getCurrentUser();
  console.log("currentUser",currentUser);

   const  res = await myAxios.post("/user/update", {
    "id":currentUser.id,
     [editUser.value.editKey as string]:editUser.value.editValue,
   })
  if (res.data.code==0) {
    Toast.success("修改成功~")
    router.back();
  }else {
    Toast.fail("修改失败~")
  }
   console.log(res);
  //todo:将submit关联到后端数据库，去修改数据,
};


</script>

<style scoped>

</style>