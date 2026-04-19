<template>
  <van-card v-for="team in teamList"
            :desc="team.description"
            :title="`${team.name}`"

  >

    <template #tags>
      <van-tag plain type="danger" style="margin: 10px 5px">
        {{teamStatusEnum[team.status]}}
      </van-tag>
    </template>
    <template #price-top>
      <div>创建时间：{{team.createTime}}</div>
      <div>过期时间：{{team.expireTime}}</div>
    </template>
    <template #bottom>
      <div>人数：{{team.hasJoinUsers}}/{{team.maxNum}}</div>
    </template>
    <template #footer>
      <van-button v-if="currentUser?.id!==team.createUser?.id&&!team.hasJoin"
                  size="mini"
                  @click="preJoin(team)" >加入队伍</van-button>
      <van-button  v-if="currentUser.id===team.createUser?.id" size="mini"
                   @click="doUpdate(team.id)">更新队伍</van-button>
      <van-button v-if="currentUser.id!==team.createUser?.id&&team.hasJoin" size="mini"
                  @click="doQuit(team.id)">退出队伍</van-button>
      <van-button v-if="currentUser.id===team.createUser?.id&&team.hasJoin" size="mini"
                  @click="doDelete(team.id)">解散队伍</van-button>
    </template>

  </van-card>
  <!-- 搜索提示 -->
  <van-empty v-if="teamList?.length<1"  image="search" description="数据为空" />

  <van-overlay :show="show">
    <div class="wrapper" >
      <div class="block" >
        <van-cell-group inset>
          <van-field  placeholder="请输入密码：" v-model="password"/>
        </van-cell-group>
        <van-button plain type="success"   size="small"
                      @click="doJoin"
                      style="width: 50%;margin-bottom: 0px;"
          >确认</van-button>
        <van-button plain type="primary"    size="small"
                      @click="doCancel"
                      style="width: 50%;margin-bottom: 0px;"
          >取消</van-button>


      </div>
    </div>
  </van-overlay>
</template>
<script setup lang="ts">
import {TeamType} from "../model/team";
import {teamStatusEnum} from "../constants/team";
import myAxios from "../plugin/myAxios";
import {Dialog, Toast} from "vant";
import {onMounted, ref} from "vue";
import {getCurrentUser} from "../service/getCurrentUser";
import {useRouter} from "vue-router";
import {y} from "vue-router/dist/router-CWoNjPRp";
const router = useRouter();
interface teamListType {
  teamList: TeamType[];
}
const props = defineProps<teamListType>();
const show = ref(false);
const password = ref("");
const joinTeamId = ref(0);
const doCancel = ()=>{
  show.value=false;
  joinTeamId.value=0;
  password.value="";
}
const preJoin= (team:TeamType) => {
    joinTeamId.value=team.id;
    if (team.status===0){
      doJoin();
    }else {
      show.value=true;
    }
}
/**
 * 加入队伍
 * @param teamId
 */
const doJoin = async () => {
  show.value=false;
   const  res = await myAxios.post("/team/join", {
     password:password.value,
     teamId:joinTeamId.value,
  })
  if (res.data.code === 0) {
    Toast.success("成功加入队伍")
    window.location.reload();
  }else {
    Toast.fail("加入队伍失败"+( res.data.message?`，${res.data.message}`:""));
  }
  console.log(res.data.message)
  joinTeamId.value=0;
  password.value="";
};
/**
 * 退出队伍
 * @param teamId
 */
const doQuit = async (teamId: number) => {
  const  res = await myAxios.post("/team/quit", {
    teamId
  })
  if (res.data.code === 0) {
    Toast.success("成功退出队伍");
    window.location.reload();
  }else {

    Toast.fail("退出队伍失败"+( res.data.message?`，${res.data.message}`:""));
  }
  console.log(res.data.message)
};
/**
 * 解散队伍
 * @param teamId
 */
const doDelete = async (teamId: number) => {
  const  res = await myAxios.post("/team/delete", {
    teamId
  })
  if (res.data.code === 0) {
    Toast.success("成功解散队伍");
    window.location.reload();
  }else {

    Toast.fail("解散队伍失败"+( res.data.message?`，${res.data.message}`:""));
  }
  console.log(res.data.message)
};
const currentUser = ref()
onMounted(async () => {
  currentUser.value = await getCurrentUser();
})
const  doUpdate =  (id:number) => {
  router.push({
    path:"/team/update",
    query: {id}
  });
}

</script>

<style scoped>
.wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.block {
  width: 350px;
  height: 56px;
  padding-top: 20px;
  background-color: #fff;
  border-radius: 10px;
}
</style>