import myAxios from "../plugin/myAxios";
import {getLoginUserState, setLoginUserState} from "../store/loginUserState";

/**
 * 从服务器,获取当前用户信息
 */
export const getCurrentUser = async () => {
    const res = await myAxios.get("/user/current");
    if (res.data.code === 0) {
        /**
         * 缓存
         */
        setLoginUserState(res.data.data);
        return res.data.data;

    }
    return null;
}