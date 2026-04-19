<template>
<div id="teamPage">
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
          v-model="addTeamData.name"
          name="name"
          label="队伍名"
          placeholder="请输入队伍名"
          :rules="[{ required: true, message: '请输入队伍名' }]"
      />
      <van-field
          v-model="addTeamData.description"
          rows="1"
          autosize
          label="队伍描述"
          type="textarea"
          placeholder="请输入队伍描述"
      />
      <van-field name="stepper" label="最大人数">
        <template #input>
          <van-stepper v-model="addTeamData.maxNum"
          min="3" max="10"
          />
        </template>
      </van-field>
      <van-field name="radio" label="队伍状态">
        <template #input>
          <van-radio-group v-model="addTeamData.status" direction="horizontal">
            <van-radio name="0">公开</van-radio>
            <van-radio name="1">私有</van-radio>
            <van-radio name="2">加密</van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field
          v-if="Number(addTeamData.status)===2"
          v-model="addTeamData.password"
          type="password"
          name="密码"
          label="密码"
          placeholder="请输入队伍密码"
          :rules="[{ required: true, message: '请输入队伍密码' }]"
      />
      <van-field
          v-model="addTeamData.expireTime"
          is-link
          readonly
          name="datetimePicker"
          label="过期时间"
          placeholder="点击选择时间"
          @click=" showPicker = true;"
      />
      <van-popup v-model:show="showPicker" position="bottom">
        <van-datetime-picker
            type="date"
            title="选择年月日"
            :min-date="minDate"
            @confirm="onConfirm"
            @cancel="showPicker = false"
        />
      </van-popup>
    </van-cell-group>
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit">
        创建
      </van-button>
    </div>
  </van-form>
</div>
</template>
<script setup lang="ts">
import {ref} from "vue";
import myAxios from "../plugin/myAxios";
import {Toast} from "vant";
import {useRouter} from "vue-router";
const router = useRouter();
const initTeam={
  "description": "",
  "expireTime": "",
  "maxNum": 0,
  "name": "",
  "password": "",
  "status": 0
}
const addTeamData=ref({...initTeam});
const showPicker=ref(false);
const minDate=new Date();
const onConfirm=(date:Date)=>{
  showPicker.value = false;
  const year=String(date.getFullYear());
  const month=String(date.getMonth() + 1).padStart(2,"0");
  const day=String(date.getDate()).padStart(2,"0");
  addTeamData.value.expireTime=`${year}-${month}-${day}`;

}
const onSubmit=async ( )=>{
 const  res = await myAxios.post("/team/add",addTeamData.value)
  if(res.data.code===0){
    Toast.success("创建成功~")
    router.push({
      path:"/team",
      replace:true,
    })
  }else{
    Toast.fail("创建失败~");
  }
}
</script>


<style scoped>

</style>