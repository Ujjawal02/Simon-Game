// h1 = document.querySelector('h1');
// function changeColor(color,delay,nextColorChange){
//     setTimeout(() => {
//          h1.style.color = color;
//          if(nextColorChange) nextColorChange();
//     }, delay);
// };


// changeColor("red",1000,()=>{
//     changeColor("#3a8771",1000, ()=>{       
//         changeColor("#c23532",1000, ()=>{
//             changeColor("#d23552",1000, ()=>{
//                 changeColor("#e20222",1000,);
//             });
//         });
//     });
// });

h1 = document.querySelector('h1');
function changeColor(color,delay){
    return new Promise((resolve, rejected)=>{
        setTimeout(() => {
         h1.style.color = color;
         resolve("color changed");
    }, delay);
    });
};
//ye function ek promise return krega fullfill(resolve) pending rejected

// let reqPromise = changeColor("red", 1000);
// console.log(reqPromise);


changeColor("red",100)
.then(()=>{
    console.log("red color was changed")
    return changeColor("orange", 1000);
})
.then(()=>{
    console.log("Orange color comppleted");
    return changeColor("green", 1000);
})
.then(()=>{
    console.log("green color was completed")
    return changeColor("blue",1000);
})


// changeColor("red",1000,()=>{
//     changeColor("#3a8771",1000, ()=>{       
//         changeColor("#c23532",1000, ()=>{
//             changeColor("#d23552",1000, ()=>{
//                 changeColor("#e20222",1000,);
//             });
//         });
//     });
// });