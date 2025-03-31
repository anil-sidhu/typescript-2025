"use strict";
let userData20 = "Anil sidhu";
// userData20=true
// if(typeof userData20 =="boolean"){
//     console.log('this is a bool data type');
// }
// else if(typeof userData20 =="string"){
//     userData20
//     console.log('this is a string data type');
// }else{
//     console.log("this is a number");
// }
// function checkDataType(data:string | number){
//     if(typeof data =='number'){
//         console.log("this is a number");
//     }else{
//         console.log("this is a string");
//     }
// }
// checkDataType('anil')
class Product21 {
}
var p1 = new Product21();
class Order21 {
}
var o1 = new Order21();
var userData22;
userData22 = {
    name: 'anil sidhu',
    city: 'gurgaon'
};
var userData21 = {
    id: 100,
    email: 'anil@test.com'
};
function checkUserInfo(data) {
    if (data.name != undefined) {
        console.log('this is a user data');
    }
    else {
        console.log('this is a user info');
    }
}
checkUserInfo(userData22);
