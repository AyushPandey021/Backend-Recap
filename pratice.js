//Amstrong number 
let a = 153 
let b = a 
let sum = 0 
while(b>0){
    let digit = b %10 
    sum+=digit**3
    b = Math.floor(b/10)

}
console.log(sum === a);


// factorial of number
let  n = 5
let res = 1 
for(let i = 1; i<=n;i++){
    res*=i
}

console.log(res);


let num =333
let rev= 0
 while(num>0){
    let digit = num%10
    rev = rev *10 + digit
    num = Math.floor(num/10)

 }
 console.log(rev==num);





