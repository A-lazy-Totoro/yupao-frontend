import IndexPage from "../pages/IndexPage.vue";
import TeamPage from "../pages/TeamPage.vue";
import UserPage from "../pages/UserPage.vue";
import SearchPage from "../pages/SearchPage.vue";
import UserEditPage from "../pages/UserEditPage.vue";
import SearchResultPage from "../pages/SearchResultPage.vue";
import UserLoginPage from "../pages/UserLoginPage.vue";
import TeamAddPage from "../pages/TeamAddPage.vue";
import TeamUpdatePage from "../pages/TeamUpdatePage.vue";
import UserUpdatePage from "../pages/UserUpdatePage.vue";
import UserTeamCreatePage from "../pages/UserTeamCreatePage.vue";
import UserTeamJoinPage from "../pages/UserTeamJoinPage.vue";

const routes = [
    { path: '/',title:"伙伴匹配", component: IndexPage },
    { path: '/team',title:"找伙伴", component: TeamPage },
    { path: '/user/update',title:"用户信息", component: UserUpdatePage },
    { path: '/user/team/create',title:"我创建的队伍", component: UserTeamCreatePage },
    { path: '/user/team/join',title:"我加入的队伍", component: UserTeamJoinPage },
    { path: '/user',title:"用户主页", component: UserPage },
    { path: '/search',title:"伙伴匹配", component: SearchPage },
    { path: '/user/edit',title:"修改信息", component:UserEditPage },
    { path: '/user/userSearch',title:"伙伴匹配",name:'userSearch', component:SearchResultPage },
    { path: '/login',title:"伙伴匹配", component: UserLoginPage },
    { path: '/team/add',title:"伙伴匹配", component: TeamAddPage },
    { path: '/team/update',title:"伙伴匹配", component: TeamUpdatePage },
];
export default routes;