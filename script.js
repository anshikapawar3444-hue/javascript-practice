// Var keyword (function or globally - scoped variable)
// var n = 5;
// console.log(n);
// var n = 20;            // reassigning is allowed
// console.log(n);

// let keyword (block-scoped)
// let n = 10;
// n = 20;               // value can be updated
// let n = 15;           can not redeclare
// console.log(n)

// Constant keyword (cannot be reassigned)
// const n = 100;
// n = 200;              this will throw an error 
// console.log(n)

// let a = 78;
// let b = null;
// let c = "anshika";
// let d = Symbol("i am symbol");
// let e = BigInt (567) + BigInt(3);
// let f = true;
// let g = undefined;
// let h;
// console.log(a,b,c,d,e,f,g)
// console.log(typeof g)

// non-primitive type
// let obj = {
//     name : "amrit",
//     age : 25
// };
// console.log(obj)
// let a = ["red" , "green"];
// console.log(a);
// function fun() {
//     console.log("hello")
// };
// fun()

// console.log(null === undefined);
// console.log(5>3>2);              // 5 > 3 evaluates to true. Then, true > 2 , true = 1
// console.log("10" < "9");         // becoz of unicode
// console.log(true == 1);
// console.log([] == []);
// console.log(undefined > 0);
// console.log("5" === 5);
// console.log([1,2] == [1,2]);  //each array is a separate object in memory, their references are different, and thus the comparison returns false.
// console.log(Infinity > 1000);

// let a = "anshika";
// let b = 8;
// console.log(a+b);
// console.log(typeof a);
// console.log(typeof (a+b));

// JS Arithmetic operators
// const sum = 5+3;
// const diff = 7-6;
// const mul = 2*4;
// const div = 10/2;
// console.log(sum,"\n",diff,"\n",mul,"\n",div);

// let a =4;
// console.log("++a = " ,++a); //5
// console.log("a++ = " ,a++); //5
// console.log("--a = " ,--a); //5
// console.log("a-- = " ,a--); //5
// console.log("a = " ,a); //4
// console.log("a-- = " ,a--); //4


// JS assignment operators
// let n = 10;
// n+=5;
// n-=5;
// n*=2;
// console.log(n)

// comparion operators (>= , === , > , < , <=  ,!==)

// JS logical operators
// const a = true , b = false;
// console.log(a &&b );
// console.log(a || b);
// console.log(!a);

// let a = 6;
// let b = "6";
// console.log("a==b" ,a==b);
// console.log("a!=b" ,a!=b);
// console.log("a===b" ,a===b);
// console.log("a!==b" ,a!==b);


// JS bitwise operators
// console.log(5 & 1);  AND
// console.log(5 | 1);  OR
// console.log(5 ^ 1);  XOR 
// ~bitwise not

// JS ternary operator
// const age = 20;
// const status = age >= 18 ? "Adult" : "Minor";
// console.log(status)

// JS unary operator
// let n = 5;
// console.log(++n);
// console.log(--n);
// console.log(n--);


// BigInt operators = allow calculations with numbers beyond the safe integer range.
// const big1 = 123456789012345678901234567890n;
// const big2 = 987654321098765432109876543210n;
// console.log(big1 + big2);

// const obj = { name: "Aman", address: { city: "Delhi" } };
// console.log(obj.address?.city);
// console.log(obj.contact?.phone);




// JS CONDITIONAL STATEMEMNTS
// const num = 5;
// if (num>0) {
//     console.log("the num is positive")
// };

// let num = -10
// if (num>0) 
//     console.log("no. is positive");
// else
//     console.log("no. is -ve");

// let day = "saturday"
// switch (day) {
//     case "monday":
//         console.log("day is monday");
//         break;
//     case "tuesday":
//         console.log("day is tuesday");
//         break;
//     default:
//         console.log("day is not monday");
// }

/* this is a multi
line
comment */
// for prompt is not define error use this syntax

// let age = 17;
// if (age>10 && age<20) {
//     console.log("yes");
// }
// else {
//     console.log("no");
// }

// let day = "sunday";
// switch (day) {
//     case "sunday":
//         console.log("day is sun");
//         break;
//     case "saturday":
//         console.log("day is sat");
//         break;
//     default :
//         console.log("day is not valid");
//         break;
// }

// let num = 9;
// if (num%2==0 && num%3==0) {
//     console.log("yes it is div by both 2 and 3")
// }
// else {
//     console.log("no it is not div by both 2 and 3")
// }

// ternary operator
// let age = 17;
// console.log((age>18) ? "you van drive" : "you cannot drive")

// loops

// for (let i=0;i<8;i++) {
//     console.log(i)
// }
// let n = prompt("enter the no = ")