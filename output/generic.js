"use strict";
function fruits10(name) {
    return name;
}
function fruitsAny(name) {
    return name;
}
// let onlyFruit=fruitsAny("apple")
// let onlyNum=fruitsAny(100)
// let onlyBool =fruitsAny(true)
let onlyFruit = fruits10("apple");
let onlyNum = fruits10(100);
let onlyBool = fruits10(true);
function Users17(data) {
    return data[0];
}
let userCollection = Users17([10, 30, 40]);
