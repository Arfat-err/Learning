let promise = new Promise((resolve, reject) =>{
    let condition = false;
    if(condition){
        resolve("Success!");
    } else {
        reject("Failure!");
    }
});

promise.then((message) =>{
    console.log("Promise resolved: " + message);
}).catch((error)=>{
    console.log("Promise rejected: " + error);
}).finally(() =>{
    console.log("Promise has been settled (either resolved or rejected).");
});