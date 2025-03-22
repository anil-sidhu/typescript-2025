"use strict";
var college;
(function (college) {
    college[college["student"] = 0] = "student";
    college[college["teacher"] = 1] = "teacher";
    college[college["labsStaff"] = 2] = "labsStaff";
    college[college["management"] = 3] = "management";
})(college || (college = {}));
var Fruits;
(function (Fruits) {
    Fruits["A"] = "apple";
    Fruits["B"] = "banana";
    Fruits["C"] = "cherry";
})(Fruits || (Fruits = {}));
var fruitName = Fruits.B;
fruitName = Fruits.A;
console.log(fruitName);
var who = college.management;
