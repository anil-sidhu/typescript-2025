"use strict";
function loopFunction() {
    while (true) {
        console.log("loop");
    }
}
function simple1() {
    throw new Error("output and  data not found");
}
simple1();
