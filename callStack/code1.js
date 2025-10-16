function one(){
    return 1;
}
function two(){
    return one() + one();
}
function three(){
    let ans = two() + one();
    // return ans;
    console.log(ans);
}
three();

//Synchrouns Nature of Java Script
let a = 10;
console.log(a);
let b = 30;
console.log(b);
console.log(a+b);


//Asynchrouns - > Nature
setTimeout(()=>{
    console.log("Apna College");

},2000);//Wait in browser-> Browser Store for time and then give call to js call stack

setTimeout(()=>{
    console.log("Helllo world");

},2000);

console.log("Hello....");




