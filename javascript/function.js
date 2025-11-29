///// function//////////////////
// function guigui(a,b,c,d,e){
//     const sum=(a+b+c+d+e);
//     console.log(sum);

// }
// guigui(3,4,5,7,8);
// guigui(7,8,8,9,6)

///////rest optertor//// ue apki value ko ek arrays mai print kare dega
// function guigui(...num){
//     ///arrrays abb loop lage ke print kare do no//////
//     let sum=0;
//     for(let n of num){
//         sum+=n;
//     }
//     console.log(sum)
    

// }
// guigui(3,4,5,7,8);
// guigui(7,8,8,9,6)

// /////// fuction exprisionnn ///////
// let arrays= function(num1,num2){
//     return(num1+num2);
    
// }
// console.log(arrays(3,4))

////// ager tum print pehele karwne chaoge usko let karke toh nhi print hoge jo abhi humne uper print kiya hai value store karke
////// per ager usko "function" mai karte toh usko hum pehle bhi kare sakte hai iske baaar mai hum aage dekhe ge hositing mai!!!!!

//////// arrow function ////////////////////
// const aryan = (num1, num2)=>num1+num2
//     ///// " =>" this is called the arrow fnction to use as a function and function name and work as same as function...
//     //// if youu return function or something you do not write return as just give write to ater arrow function .....

// console.log(aryan(3,4))
// ///// when there is present ine parameter in the finction so you do not use bracet in the function just write bina nracets ke ex-
// const square= num=> num*num ;
// console.log(square(6)


//////// return a object directily with let any var or let ........
// let aryan= ()=>{
//     return{
//     name: "aryan singh",
//     system: "777"

//     }
// }
// console.log(aryan())

///// bina return ke bhi return kare sakte ho base bracket ak use karo "({ })"  aur iske anher likhe do mast.....
//  let aryan= ()=>({ name: "aryan singh" ,  system: "777"
//     })


////// IIFE /////////
// (()=>{
//     console.log(6+7)
// })()
//////ek or tarik hai function e ander likhe do
// (function aryan(){
//     console.log("aryan singh")
// }) ()


//////// callback function ///////////////////

// function arran(){
//     console.log("arr tum he na aryan mast company hai tumeri trillons ka profit")
// }
// function sys(aloo){
//     console.log("system")
//     aloo()
// }
// sys(arran)
(  function aryan(){
    console.log("aryansingh")

}) ()

///// isme jisko bhar likhe hai usme kuch value dale do fir jiski bhi callback karne hai usko kare do.......
/////////////end//////////////////////////////////////////////////
