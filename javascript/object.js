////////object///
// /// key value//// let understant key value is where yoy write word before : that is key
// let a={
//     name:"aryan singh",
//     age: 18,
//     dis: "sector", 
// }
// console.log(a)
// console.log(a.age)/// kis key ko access karne
// // kisse new key ko add karne hai toh uske bhi kare sakte ho
// // a.addhercard = "hindu"; //// isse new key add ho gyi kisse bhi object value mai
// // a.age= 20, //// isse value update bhi karte sakte bhi ho kitne simple hai js ....
// // delete a.dis, /// isse tum kis bhi key ko delete kare sakte ho
// // console.log(a)
// // /// ager spaces add karne hai toh string ka use karo kyuki ye sab backend string mai store hoti hi
// //// object mai value reference mai hoti hai tpoh ager 2 mai change hoge toh main value mai change hoga

// ////// ager kise ki bhi "key" ye "ye key value print" karne hai toh isse usse karo..
// console.log(Object.keys(a));
// console.log(Object.values(a))
// console.log(Object.entries(a)) /// isse pure value print ho jyage


// /// abb loop vhale te hai////
// for(let keys in a){
// //     console.log(keys,)//// isse keys print ho gyi loop mai
//     console.log(a[keys])/// issse keys ki value print kare sakte ho /////



////////// object ki distructing karne /// matlab value ko bhar nikale ke value ko print karne
// let arr2={
//     age: 67,
//     name: "aryan singh",
//     loc: "sec 128 asagarpur"
// }
// // const{name,age}= a
// console.log(name,age)

//// ager arr ko karne hai toh voh bhi kare sakte ho////
// const arr=[50,69,59,59]
// const[first ,second]= arr;
// console.log(first,second)

/// hum dirct "of "loop obeject pe nhi lage sakte hai///
///per arr pe lage sake hai jo humne abhi padhe tha l=ki "object.key(arr name)" se object ko arrr bane sakte hai fir uske fir hum lage sakte hai of loop
// const arr2=[Object.keys(a)]
// for(let keys of arr2)
//     console.log(keys)
/////// value print karni hai tohobject mai values likhe dena////////
// let arr3={
//     age :67,
//     name: "aryan singh",
//     //// function ka bhi use kare sakte ho////
//     boooobuuu: function(){
//         console.log( `aryan work hard and nver give up ${arr3.age}`) //// $ isse tum kise bhi value ko access kare sakte ho/////
//     }
// /////////////////"Imp baat" arr ko refer karne ke liye abb " "this" " ka usse karo kyuki yee arr ko refer karte hai;

// }
// for(let [keys,value] of Object.entries(arr3)){
// console.log(keys, value);
// arr3.boooobuuu();
// }


/////// NESTED OBJECT MATLAB OBJ KE ANDER ONJ HOGE////////
let a ={
    dd: "uu",
    system: " aryan bhai",
    address:    {

        age: 24,
        oyyye: "aran hi kehde"

    }
}
console.log(a.address)
