//// for each, map, filter, reduce, set///////

////////for each?////////////////////////////////////
// const arr=[40,70,50,30,60]
// arr.forEach((number,index,arr)=>{
//     console.log(number,index,arr)})

    ////////////////////////filter////////////
    // const arr1=[50,70,60,709,24,78,89,79]
    //  const newarr=arr1.filter((number)=>number>25,) ////// to print the condition let a new arr to print...
    // console.log(newarr) 

// let arr=[50,80,90,40]
// arr.filter= function(compare){
//     const  num1= []
//     for(let num of this){
//         console.log(num)
//         if(compare(num)){
//             num1.push(num)
    
//     }
//     }
//     return num1;
// }

//     const arr3= arr.filter((num)=>num>57)
//     console.log(arr3);

    ///////////////////////map//////////////////
    // const arr=[70,90,70,60,4090]
    // const arr2= arr.map((num)=> num*5)
    // console.log(arr2)
    ////////isme hum ko bhi arr ko change kare sakte hai uske pure vaue////////

////////homework bhi hai khud ka filter function bane hai///////

/////////////////"reduce/"///////////
//accumulater= sum
////currentvalue= jo current value de arr ki ye koi bhi obj

////// iske kaam ye baass kise bhi object ko itrrate kare uski value baat hai ye ki uski value kya hogi..

/////data struture = set
/// set ek tare ka arr hi hai jise ander ke type ki unique value present hoti hai...
// isse mai unique value hi aati aati hai

const arr=[40,70,50,50,50,70,80,90]
// const arr2=  new Set(arr);
// arr2.add(20) ///// isse number add kare sakte ho 
// console.log(arr2.has(50)) /////// has se ye check hote hai ki vo value usme present hai ki nhi 
// console.log(arr2)
//   arr2.delete(40)  ///// delete karne ke kaam ate hai
//   console.log(arr2)
// arr2.clear(). /////// all value get clear////
const unique= [...new Set(arr)].      ////, isse value arrr ki form mai aa jati hai jise real world mai hum isko use kare sakte hai
console.log(unique)




    