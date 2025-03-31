declare let userData20: number | string | boolean;
declare class Product21 {
}
declare var p1: Product21;
declare class Order21 {
}
declare var o1: Order21;
interface userData {
    name: string;
    city: string;
}
interface userInfo {
    id: number;
    email: string;
}
declare var userData22: userData | userInfo;
declare var userData21: userData | userInfo;
declare function checkUserInfo(data: userData | userInfo): void;
