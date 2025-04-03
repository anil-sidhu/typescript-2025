"use strict";
var CollegeData7 = {
    name: 'iit delhi',
    location: 'delhi',
    // students:1000
};
var APICall = 'success';
APICall = "loading";
var APICall2;
APICall2 = 'error';
var randomData = 20;
var siteRoleOption = 'Admin';
var RoleName = {
    Admin: 'Anil',
    user: 'sidhu',
    guest: 'peter'
};
// APICall="pending"
// let CollegeData3:Partial<CollegeType>={
//     name:'iit delhi',
//     location:'delhi',
//     students:600,
// }
function getCollegeData(data) {
    return data;
}
getCollegeData({ name: 'iit bombay', location: 'bombay' });
function getCollegeData2(data) {
    return data;
}
getCollegeData2({ name: 'iit bombay', location: 'bombay', students: 30, branch: 3 });
var CollegeData4 = {
    name: 'iit delhi',
    location: 'delhi',
    students: 400,
    branch: 5
};
// CollegeData4.name="iit gurgaon"
var CollegeData5 = {
    name: 'iit delhi',
    location: 'delhi',
};
