///////////////////arrays////////////////////////////////// 
// let a=[100,200,600,500, 8000,"aryan",true];
// // console.log(a);
// console.log(a.length).           //// it is help to find length of arrays /////
//in arrays you can put any time type of data ex-- no, char, boolean and many more.....
// console.log(a[3]); // it works for print particular no....
// arrays are mutuble you can change any number by outside you change ////

//////////////push///////////////////
// a.push(900);
// a.push("aryan singh rana")
// console.log(a) /// you can elements with is function////

///////////////pop////////////////
   //    you can delete  last elements with ths in array ////
// a.pop();
// console.log(a);
////////////unshift/////////
// a.unshift(10);
// console.log(a);

///delete/////////
///a.shift(); /////ye aage number ko delete kare deta hai//////
/////////////(for of loop)/////////
/////isse tum direct number print kare sakte ho line mai or sidhe element
// for(let num of a){
//     console.log(num) /// num lene hoge ager number print karne hai line mai string bhi jo array mai aate hai/////
 
/// ager kise element ko delet karne hai toh tum "splice" ka use kare sakte ho;
// console.log(a.splice(2,4))
// console.log(a);
// isse tum kuch add bhi kare sakte ho bass usko side mai likhe do jisko add karne hai uski index value ke hisab se//
// ek aur hote hai "slice" isse bhi tum change kare sakte per per orginal arrays mai koi change nhi hoga
// console.log(a.slice(2,5));
// console.log(a) ///// nothing in change in orginal arrays//////

///// isse tum kisse bhi arrys ko merge kare skate ho matlab jode sakte ho - "concat"
// let u=[90,70 ,79];
// let i=["aryan" , 78, 68]
// let arr3= [ u.concat(i)]
// console.log(arr3)

////// spread opertator//
// ye use aate hai arr ko kich deta hai aur uske hare ek elements ko bhar leke aate hai ///////
// let t=[50,80,89,45,35,"aryan"]
// let y=[78,89,45,67,89]
// let arr4=[...t,...y]
// console.log(arr4)

// ///// kise ko bhi string karne ho//
// let e=["aryan" ,"tanu" ,"aditya"]
// console.log(e.toString())
// /// one more thing is" " join" it help you change how to print your string
// console.log(e.join("$"))


/////////simple searching//////////////////////////////////////////
// let e=["aryan" ,"tanu" ,"aditya"]
// console.log(e.indexOf("tanu"))/////isse tum kise bhi first index find kare sakte ho ager vo repeat nhi hai toh varne ye sabke ki nikale degi
// console.log(e.lastIndexOf("aryan"))////// ye last index nikale ta hai
// console.log(e.includes("aryan"))//// ye baat hai ki vo value arryas mai hai bhi ke nhi



//////// sorting  arrays ///////////////////////

// let r = [ " aryan", "aditya", "tanu", "mummy", " papa"] ///// it comapre teh asscii value you can see or any website to go through
// r.sort(); ////// this called sorting
// r.reverse(); /// this tum reverse kare sakte ho
// let y =[100,50,60,30,50] /// ye inko bhi ascii no ke base mai sort karte hai na ki no ke base pe
// console.log(r) 
// let u=[50 , 80,10000,5000,6000,47,50]
// u.sort((a,b)=> a-b); //// ye issme humne function ke use kiye hai sort karne ke liye jo hum aage padhe ge jab tak ke liye samajh lo!!111
/// ye kye kare rhe hai //
/// value gar positive hai rhi hai toh b ko a bane deta hai and a k bhi
/// value ager negative aati hai toh a ko ko a hi rehne deta hai
//// aur descending ke liye base " b-a " kare do simple.....
// console.log(u)
// console.log(y)
/////// ek ek arr ko ek sath ke kaise kare/// like a 2d arrays matlab arr ke ander arr
// const yup=[50,70,9[80,[30],50],70,70,100]
// const r= yup.flat(Infinity);
// console.log(r)