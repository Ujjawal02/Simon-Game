let h1 = document.querySelector("h1");


// setTimeout(()=>{
//     h1.style.color = 'red';
// },1000);
// setTimeout(()=>{
//     h1.style.color = 'orange';
// },2000);
// setTimeout(()=>{
//     h1.style.color = '#f87879';
// },3000);

// function changeColor(color){
//     h1.style.color = color;
// }
// //Aaise  function ASynchrounsally kam nahi karega
// // setTimeout(changeColor("red"),1000);
// // setTimeout(changeColor("#3a8771"),2000);
// // setTimeout(changeColor("#b23532"),3000);


// function changeColor(color,delay){
//     setTimeout(() => {
//          h1.style.color = color;
//     }, delay);
// };
// changeColor("red",1000);
// changeColor("#3a8771",2000);
// changeColor("#b23532",3000);
//There also come a problem we want next function call after when first completed if first not complered then no need to proceed
//For this We use callHell give a callback for calliing every function


function changeColor(color,delay,nextColorChange){
    setTimeout(() => {
         h1.style.color = color;
         if(nextColorChange) nextColorChange();
    }, delay);
};
changeColor("red",1000,()=>{
    changeColor("#3a8771",1000, ()=>{       
        changeColor("#c23532",1000, ()=>{
            changeColor("#d23552",1000, ()=>{
                changeColor("#e20222",1000,);
            });
        });
    });
});
//this is called callBack nesting = callback hell
//this is a actual problem with asynchrouns work with java Script
//For ignoring callBack Hell We learn -> promise, async % awaif



