let globalVar = "I am a global variable";

const scopeDemo = () => {
    let functionVar = "I'm a function variable";
    if(true){
        let blockVar = "I'm a block variable";
        console.log(globalVar);
        console.log(functionVar);
        console.log(blockVar);
    }
    console.log(functionVar);
}

scopeDemo();
console.log(globalVar);
//console.log(functionVar);
//console.log(blockVar);