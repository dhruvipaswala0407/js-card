var a = 0;
let c = a;
if(a > 0){
    c = a / 2;
}else{
    c = a + -10;
}

let d = c * 10;
let e = 50 - d;
console.log("e -->" , e );

// lader else-if 
// discount logic box
// $100 --> 20%
// $50 --> 10%
// $25 --> 5%
// $25 --> 0%
let cartTotal = 50;
let discount = 0; 

if(cartTotal >= 100){
    discount = 0.20;
}else if(cartTotal >= 50){
    discount = 0.10;
}else if(cartTotal >= 25){
    discount = 0.05;
}else{
    discount = 0;
}

const discountAmount = cartTotal * discount;
const finalPrice = cartTotal - discountAmount;

console.log("Your Total Amount" , finalPrice );

// nested if-else
// Event Admission & Ticket Validation System. 
// Primary check: Check if the user has a valid ticket.
// Nested check (if ticket is valid): Check the attendee's age category:
// --> Age 18 and older: Check if they are a VIP member:
// ---> If VIP: Admit to the VIP Lounge with free access.
// ---> If Standard: Admit to General Admission.
// Age under 18: Admit to the Minor/Teen Zone (Must be accompanied by a guardian).
// If ticket is invalid/missing: Deny entry entirely.
var name12;
let valid;
var age;
let vip;
let  hasGuardian;
// first check 
name12 = "Sarah"; 
valid = true ;
age = 28;
vip = true; 
hasGuardian = false;
// second check
name12="Dhruvi";
valid = true;
age = 17;
vip = false ;
hasGuardian = true;



console.log(`Checking entry for: ${name12}...`);
if(valid){
    if(age >= 18){
        console.log("Ticket verified.");
       if(vip){
        console.log("Access Granted: Welcome to the VIP Lounge!")
       }else{
        console.log("Access Granted: General Admission area.")
       }
    }else{
       if (hasGuardian) {
        console.log ("Access Granted: Youth Zone (Guardian verified).");
      } else {
        console.log("Access Denied: Minors require a guardian present.");
      }
    }
}else{
    console.log("Access Denied: No valid ticket found. Please visit the box office.")
}
