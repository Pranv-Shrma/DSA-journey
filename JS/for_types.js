function printIndex(){
    arr = ['a','b','c','d']
    
    for (let i in arr){
        console.log(i)
    }
}


function printValue(){
    arr = ['a','b','c','d']
    
    for (let i in arr){
        console.log(arr[i])
    }
}
// ye dono same output denge 
function printValueDirect(){
    arr = ['a','b','c','d']
    
    for (let i of arr){
        console.log(i)
    }
}


printIndex()
console.log("DONE")

printValue()
console.log("DONE")

printValueDirect()
console.log("DONE")