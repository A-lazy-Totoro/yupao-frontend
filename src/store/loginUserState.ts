let loginUserState:any;
const setLoginUserState = (user:any)=>{
    loginUserState = user;
}
const  getLoginUserState = () => {
    if (loginUserState) {
        return null;
    }
    return loginUserState;
}
export {setLoginUserState,getLoginUserState};