/**
 * 用户类别
 */
export type TeamType={
    id:number;
    description: string;
    expireTime?: Date;
    maxNum: number;
    name: string;
    password: string;
    //todo:定义枚举值类型，更规范
    status: number;
    createTime:Date;
    updateTime:Date;
    createUser?:UserType;
    hasJoin:boolean;
    hasJoinUsers?:number;
}
