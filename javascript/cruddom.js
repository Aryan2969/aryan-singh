// const newelement= document.createElement("h2")
// newelement.textContent= "one day become a millnonire";              ////// ye pe shar kaaam kiye sab bana ka 
// newelement.id= "sher";

const { Fragment } = require("react/jsx-runtime");

///new element to catch the html elements by id or class
// const fooo= document.getElementById("uu");
// fooo.after(newelement);
// fooo.before(newelement)
//// ager tum ek class ka name dena ho toh " classname " ka use karo!!!!
// newelement.classname= "uu";
// ////// agar bhot sare class ko add karne ho toh;
// newelement.classlist.add("bhabhi")
// newelement.classlist.add("discountdogi")

// ///// hum aatribute bhi bane sakte khud se jaise ////
// newelement.setAttribute("hello","system")
// console.log(newelement.getAttribute("hello"))
// const list= document.createElement("li")
// list.textContent="i love you"


// const new5 = document.getElementById("listing")
// new5.append(list);
new5.prepand(list); ////    ////////// isse elements automatic first pe aa jate hai //// simple//


// //////abb list ko add karne hai
/// sbb s e hai jo upper kiya hia bass ke new chiz hai
/// ager element ke niche koi elements add karne ho toh toh uake liye
/// first let take a element
const log= document.getElementById("listing")
new5.childern[1].after.('list4') .///// isme elment main abhi liye nhi hai bass mane lo kyuki alse hu mai jo karne hai kare lo



///// abb mane lo ye tumko arr ki form mai diyo ho aur tumko isko ad karne ho toh yum kya karo ge//
// const arr=[ "aloo", "halwa", "system","maggee"]
// const arr2= document.getElementById("yy");
// for(let food of arr){
//     const jj= document.createElement('list')
//     arr.textContent= "foood"
//     arr2.append(list)
// }
// ///// abb ye kamm itne oppotimize nhi hai toh iske liye mai use karu ga 
// /// toh app pehle ke fragment name hai iske jise y store kare sakte hao'
// cont Fragment = document.createDocumentFragment();{

// Fragment.append(list) }//// isko fir hum hum {} mai store karke bhar fragment ko  ul mai dale call kare lege

// arr2.append(fragment);
//// aur ager kise bhi element  ko remove karne ho toh uske liye bhi remove naam aate hai
// bass element ko select karo aur jisko remove karne bia usko kare do
 /// aur jsie bhi element ko remove karne hai usko element ko id se select akrke remove kare do baasss istne simple hai

 ////////innnerhtml////////
 ///// kabhi bhi innerhtml ka use mate karne kyuki uski jaghe hum textcontent use kare sakte hai//
 /// ager hum inner html likhte hai toh jab hum uske ander change karte hai toh ager ko html tag likhe toh//
 /// voh usko html tag hi mante hai prr textcontent usko text hi ki terha mante hai aur uusko print kate hai///
 /// its is same sa textcontent jo uper bole hai vo delha lena ////
 