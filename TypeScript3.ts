// interface Person{
//     name:string,
//     age:number,
//     gender:string
//     aadhar?:number
// }
// const obj:Person={
//         name:"sonu",
//         age:20,
//         gender:"male",
        


// }

// // latest exmaple
// interface customer{
//         name:string,
//         age:number,
//         balance:number

// }
// const obj2:Partial<customer>={
//         name:"Rohit",
//         balance:210,
//         age:20 

// }


//  interface people {name:string,age:number}:
// const arr:people[]=[{name:"Rohit",age:20},{name:"MOhit",age:19}]

// function greet(a:number):number{
//         console.log(a);
//         return a+6;
// }
// console.log(greet(10));

// function meet(msg:string,val:number){
//                 console.log(msg,val);
// }
// meet("anishika verma",1000);

// function neet(msg:string="jit"){
//         console.log(msg);
// }
// neet(); 
// neet("Bituu")

// // optinal parameter


// function GATE(person?:string){
//         console.log(person || "Mohan");
// }
// GATE("Rohit");
// GATE();

// // arrow function
// const sum=(a:number,b:number):number=>{
//         return a+b;
// }
// console.log(sum(3,4));

// // call back function

// function palceOrder(order:number,callback:(amount:number)=>void):void{
//         const amount=order+10;
//         callback(amount);

// }
// const callback=()

// function total(...arr:number[]){
//         let ans=0
//         arr.forEach((val)=>ans=ans+val);
//         console.log(ans);

// }
// total(2,3,4,5,6,78,9,9); 

// function total(...arr:number[]){
//         let ans:number=0;
//         arr.forEach((val:number)=>ans=ans+val);
//         console.log(ans);
// }
// total(2,13,42,56,24,553,34);


// class in TS
// class Person{
//         name:string;
//         age:number;
        

//         constructor(n1:string,n2:number) {
//         this.name=n1;
//         this.age=n2;
//         }

// }

// const obj1=new Person("sonu",29);
// const obj2=new Person("nitin",24);
// console.log(obj1);
// console.log(obj2);

// public private protected
// javascript ke andar sirf public hi rahti hai

// class Customer{
//        name:string;
//          age:number;
//         balance:number;

//         constructor(name:string,age:number,balance:number){
//                 this.name=name;
//                 this.age=age;
//                 this.balance=balance
//         }
// }
// const P1=new Customer("deepak",20,402)
// console.log(P1);
// console.log(P1.age);
// console.log(P1.balance);

// class Employess extends Customer{
//         salary:number;

//         constructor(salary:number,name:string,age:number,balance:number){
//                 super(name,age,balance);  
//                 this.salary=salary;
// }

// }
// const E1=new Employess(345,"");


// extend keyword
// interface human{
//         name:string,
//         age:number

// };
// interface Teacher extends human{
//         salary:string,
//         id:number
// } 
// const obj:Teacher={
//         name:"sonu",
//         age:20,
//         salary:"chillar",
//         id:123
// }

// interface BankEmployee extends human{
//         salary:string,
//         postion:string
// }
// console.log(obj);

// Generic:Tempalate

// function value(a:number|string|boolean):(number|string|boolean){
//         return a;

// }
// function value<T>(a:T):T{
//         return a;
// }
// console.log(value(10));
// console.log(value("sonu"))
// console.log(value([10,12,34,23,2]));
// console.log(value(true));
// console.log(value(["mohan","rohan"]))


// interface Admin{
//         name:string,
//         age:number,
//         aadhar:T
// }
// const obj:Admin<number>{
//         name:"rOHIT",


// }