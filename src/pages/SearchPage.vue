<template>
  <div id="searchPage">
    <div>
      <form action="/">
        <van-search
            v-model="value"
            show-action
            placeholder="请输入搜索关键词"
            @search="onSearch"
            @cancel="onCancel"
        />
      </form>
    </div>
<!--    已选标签    -->
    <van-divider content-position="left">已选标签</van-divider>
    <div v-if="!activeIds.length">请选择标签</div>
    <div>
      <van-tag v-for="tag in activeIds" round :show="show" closeable size="medium" type="primary"
               @close="close(tag)">
        {{ tag }}
      </van-tag>
    </div>
    <van-divider content-position="left">全部标签</van-divider>
    <div>
      <van-tree-select
          v-model:active-id="activeIds"
          v-model:main-active-index="activeIndex"
          :items="tagList"
          @click-nav="doClickLeftNav"
          @click-item="doClickRightItem"
      />
    </div>
    <!--    搜索    -->
    <div>
      <van-button type="primary" round   block
                  @click="toSearch"
                  style="width: 80%;margin: 0 auto;">搜索</van-button>
    </div>
  </div>
</template>
<script setup lang="ts">
import {ref} from "vue";
import {Toast} from "vant";
import {useRouter} from "vue-router";
const router = useRouter();
const value = ref('');
const show = ref(true);

const onSearch = (val: string) => alert(val);
const onCancel = () => Toast('取消');
const activeIds = ref([]);
const activeIndex = ref(0);
const toSearch = ()=>{
  router.push({
    path:"/user/userSearch",
    query: {tagNameList:activeIds.value}
  });

};
//点击已选择标签x号实现关闭（取消选择），并和下方全部标签已选中的实现联动，取消选中状态
const close = (tag: string) => {
  activeIds.value =activeIds.value.filter((item) => item !== tag);
};
const tagList = [
  {
    text: '性别',
    children: [
      {text: '男', id: '男'},
      {text: '女', id: '女'},
    ],
  },
  {
    text: '身份',
    children: [
      {text: '大一', id: '大一',},
      {text: '大二', id: '大二'},
      {text: '大三', id: '大三'},
    ],
  },
];
const doClickLeftNav = (index: number) => {
  // console.log(index);
};
//形参是点击的
const doClickRightItem = (item: any) => {
  // console.log(activeIds.value);
};


</script>



<style scoped>

</style>