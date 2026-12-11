const { count } = require("node:console");

function array(){
const nums = [2,4,5,2,1,2];
const k = 2;
let count = 0;

for (let i=0; i<nums.length; i++){
//console.log(nums[i]);
if (nums[i] === k){
    count++;
}
}
return count;
}
console.log(array());
