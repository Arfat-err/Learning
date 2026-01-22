function greet() {
   let greet = 'hello!';
    return greet;
}

function morning(callback){
console.log(callback(),'good morning');
}

morning(greet);
