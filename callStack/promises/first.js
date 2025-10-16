// function saveDb(data){
//     let ineternetSpeed = Math.floor(Math.random()*10)+1;
//     // console.log("Data Speed : ", ineternetSpeed);
//     if(ineternetSpeed > 4){
//         console.log("Your data was saved", data);
//     }else{
//         console.log("Week Connection. Your data was not saved");
//     }
// }
//jo database hota hai vo internet speed pr bhoot depend krta hai 
// Agar internet speed achii hui to save otherwise save nhi hoga
// saveDb("Apna collge");



//Now Use callBack Success and Failure

// function saveDb(data, success, failure){
//     let ineternetSpeed = Math.floor(Math.random()*10)+1;
//     // console.log("Data Speed : ", ineternetSpeed);
//     if(ineternetSpeed > 4){
//         // console.log("Your data was saved", data);
//         success();
//     }else{
//         // console.log("Week Connection. Your data was not saved");
//         failure();
//     }
// }
//Pahla data saved tabhi dusra data save krna hai
//Phla save hoga tbhi dusra save hoga pr pahla save ho gya jruri nhi hai dusra ho dono sath me bhi ho skte hai



//CallBAck -> complex actual exist in real data base
// saveDb("Apna College",()=>{
//     console.log(" Success CallBack : Your data was saved");
//     //Next data save after first successfully saved
//     saveDb("hello World", ()=>{
//         console.log("Success2  : data saved");
//         saveDb("Shradha", ()=>{
//             console.log("Success3 : data saved");
//         }, ()=>{
//             console.log("failure # : Week Connection");
//         })
//     }, ()=>{
//         console.log("failure2 : data not saved");
//     });
// },()=>{
//     console.log("Failure CallBack : Week Connection. Your data was not saved");
// });
//Nested CallBack -> CallBack Hell 



//Aaisi callBack vali situation se bchane ke liye callback hell se bchne ke liye 
//.......................We Use Promises.................................



function saveToDb(data){
    // return new Promise((success, failure)=>{
    return new Promise((resolve,rejected) =>{    
    let ineternetSpeed = Math.floor(Math.random()*10)+1;
    if(ineternetSpeed > 4){
        resolve("Success : data was saved");
    }else{
        rejected("Failure : data was not saved");
    }
    });
}



// console.log(saveToDb('Apna college'));


//Error print nhi if result complete the promise was resolve, else rejected


// let result = saveToDb("Apna college");// Result is promise object
// // console.log(result);
// result.then(()=>{
//     console.log("Promise was resolve");
//     console.log(result);
// })
// .catch(()=>{
//     console.log("Promise was rejected");
//     console.log(result);
// })

//OR...............Compact version
//if database me save then else catch kro 


// saveToDb("Apna college").then(()=>{
//     console.log("Promise was resolve");
// })
// .catch(()=>{
//     console.log("Promise was rejected");

// });


//Multiple then using ....................



// First netsed 
// saveToDb("Apna college").then(()=>{
//     console.log("Promise 1 was resolve");
//     saveToDb("Hello world").then(()=>{
//         console.log("Promise 2 resolved");
//     })
// })
// .catch(()=>{
//     console.log("Promise -> Some was rejected");

// });


//Promise Chaining -> improved version -> readable
saveToDb('Apna College')
.then((result)=>{
    console.log("Promise 1 resolved");
    console.log("Result", result);
    return saveToDb("Hello World");
})
//jo phla then return krega uspr then the lgega ab Promise chaiining
.then((result)=>{
    console.log("Promise 2 resolved");
    console.log("Result", result);
    return saveToDb("Shardha");
})
.then((result)=>{
    console.log("Promise 3 resolved");
    console.log("Result", result);
})
.catch((error)=>{
    console.log("Some Promises rejected");
    console.log("Error", error);
})
//Call back hell se bhi yahi kam ho raha tha jo promises se ho rha hai

//Straight forward hai
//Promises help to save callBakc hell-> bulcky code and a compact and readable code likhne me

    
