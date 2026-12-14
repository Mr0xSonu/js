


// a="Rohit";

//number
// let a:number=10;
// let b:number=20;


// // string
// let str:string="rohit";

// // boolean
// let isExist:boolean=true;
// isExist=false;

// // bigint
// let bignumber:bigint=1234452434n;


// // null
// let abc:null=null;
// let bcd:undefined=undefined;

// let name:string="mohan";
// let honey:number=20

// const ho:number=17;

// // hw
// // compile time lang
// // interprted lang
// // JIT:just in time

// let x=20;
// x="rohit"

// let name2:string="Asha";
// let age:number=28;
// let isActive:boolean=true;

// let nothing:null =null;
// let notSet: undefined=undefined;

// // Arrays
// let scores:number[]=[90,39,77];
// let tags:Array<string>=["a","b"]; //same thing,different

// // tuples:fixed length,fixed type per position

// let point: [number,number]=[10,20];
// let entry:[string,number]=[10,20];

// // type inderence

// let city="mumbai";
// const year=2039;
// const nums=[1,3,5];

// function double(n:number){
//     return n*2;
// }

// // 4.any,unknown,never
// let x: any=5;
// x.foo.bar();//no error,but crashes at runtime

// let input: unknown="hello";

// // input.toUpperCase();  //error

// if (typeof input ==="string"){
//     input.toUpperCase();
// }

// function fail(message:string):never{
//      throw new Error(message);
// }


// // function

// function add(a:number,b:number):number{
//     return a+b;
// }

// // Arrow function
// const multiply=(a:number,b:number):number=>a*b;

// // optional parameter (type becomes number | undefined)
// function greet(name:string,greeting?:string){
//     return `${greeting ?? "hello"},${name}`;
// }

// // Default parameter
// function power(base:number,exp:number==2){
//     return base**exp;
// }
// // rest parameters
// function sum(...nums:number[]):number{
//     return nums.reduce((a,b)=>a+b,0);
// }

// // fucntion types
// let op:(a:number,b:number)=>number;
// op=add;

// // 6.Object:type vs interface

// let user:{name:string;age:number}={name:"Asha",age:2}

// // type alis
// type User={
//     id:number;
//     name:string;
//     email?:string;
//     readonly createdAt:Date;//cannot be reassigned

// };

// //interface
// interface Product{
//     id:number;
//     title:string;
//     price:number
// }
// const u:User={id:1,name:"Asha",createdAt: new Date()};
// // u.createdAt=new Date();

// Day2 part2

// let num:number=10;
// let x=10;
// x=20;

// let money;  //any type ho gya yaha
// money=20;
// money="sonu";
// console.log(money.toUpperCase());

// let val2:unknown;
// val2=10;
// val2="rohit";
// if(typeof val2 =='string')
// console.log(val2);
// if(typeof val2 ==='number')
// console.log(val2.toFixed(2));


// NON- primitive 
// let arr:number[]=[2,3,4,4,6]
// let arr2=[2,45,65,20];

// let arr3:(string | number)[]=["rohit",20,11,"sohan"];
// arr3.push(10);

// let arr4:(string | number | boolean)[]=["sonu",10,"true",true,]
// console.log(arr4);

// // tuple= tuples are arrays with a fixed m=numbers of element of specific types.

// let tuple:[string,number,number]=["Rohit",10,11];


//  code --> compile --> machine code -->RunTime --->CPU__C++
// java code-->compile --->byteCode 

// javaScript -->

// Revison
// let name: string ="Asha";
// let age:number=28;
// let isActive: boolean=true;

// let nothing:null =null;
// let notSet:undefined=undefined;

// // Array
// let scores:number[]=[90,23,32];
// let tags:Array<string>=["a","b"];

// // Tuples:fixed length,fixed type per position
// let point:[number,number]=[10,30];
// let entry:[string,number]=["age",28];

// let city="mumbai";
// const year=2026;
// const nums=[1,2,3];

// function double(n:number){
//     return n*2;
// }

// let x: any=5;
// x.foo.bar();
// let input:unknown="hello";

// input.toUpperCase();
// if(typeof input === "string"){
//     input.toUpperCase();
// }

// function

// function add(a: number, b:number): number{
//     return a + b;
// }
// add(5,10);
// console.log(add);

// // Arrow function
// const multiply =(a:number, b:number):number =>a*b;

// // optional paramenter (type becomes number | undefined)
// function greet(name: string, greeting?: string){
//     return `${greeting ?? "hello"}, ${name}`;

// }

// function power(base:number, exp: number =2){
//     return base** exp;
// }

// // Rest parameters
// function sum(...nums: number[]): number {
//     return nums.reduce((a,b)=>a+b,0);
// }
// function typws
// let op:(a:number,b:number) =>number;
// op = add;

// // object type vs interface

// // inline
// let user:{name:string; age:number}={name:"Asha",age:28};
// type User={
//     id:number;
//     name:string;
//     email?:string;
//     readonly createdAt: Date;

// };

// // interface 
// interface Product {
//     id:number;
//     title:string;
//     price:number;
// }
// const u:User ={id:1,name:"Asha",createdAt:new Date() };
// // u.createdAt =new Date();  error: ReAD only property

// let id:string |number;
// id=101;
// id="A-101";

// type Status ="pending"|"done"|"failed";

// // intersection :both combined
// type Person ={name:string};
// type Employee ={company:string};
// type Staff = Person & Employee;
// // Enums:
// enum Role{
//     admin,
//     Editor,
//     Viewer,
// }
// enums color{
//     Red= "Red",
//     Blue ="BLue",
// }
// type Role ="admin"|

// type Narrowing 
// function format (value:string | number){
//     if (type value === "string"){
//         return value.toUpperCase();
//     }
//     return value.toFixed(2)

// }

// practice project:typesd to-Do CLI
// type Priority="low "|"medium"|"high";
// interface Todo {
//     id:number;
//     title:string;
//     done:boolean;
//     priority:Priority;
//     dueDate?:Date;
// }
// const todos:Todo[]=[];
// let nextId =1;
// function addTodo(title:string,priority:Priority="medium"):Todo{
//     const todo: Todo ={id:nextID++,title,done:false,priority};
//     todos.push(todo);
//     return todo;

// }
// function completeTodo(id:number):void{
//     const tofo=todos.find(t => t.id ===id);
//     if (!todo){
//     console.log(`Todo ${id} not found`);
//     return;
//     }
//     todo.done=true;
// }
// function listTodos(filter?: {done?: boolean; priority?: Priority}): Todo[]{
//     return todod.filter(t =>
//     (filter?.done ===undefined || t.done ===filter.done) && 
//     (filter?.priority === undefined || t.priority ===filter.priority)

//     );
// }

// addTodo("learn typescript","high");
// addTodo("BUy groceries","low");
// completeTodo(1);
// console.log(listTodos({done: false}));

// 4. varibales and data types
// let age:number =30;
// let marks:number=99;
// console.log(age);
// console.log(marks);

// // string
// let name:string="sonu";
// let branch:string="AI &ds";
// console.log(name);
// console.log(branch);

// // boolean
// let isStudent:boolean=true;
// let isPassed: boolean =false;
// console.log(isStudent);
// console.log(isPassed);

// let data:any=100;
// data="sonu";
// data=true;


// // Array in typeScript

// let mark: number[]=[50,23,4,23,44];
// console.log(mark);

// // string Array
// let student:string[]=[
//     "sonu",
//     "rahul",
//     "Aman"
// ];
// console.log(student);

// using Arary Generic Syntax
// let numbers: Array<number>=[10,30,43];
// let student:[number,string,boolean];
// student =[101 ,"sonu", true ]
// console.log(student);

// // function in typeScript
// function add(a: number, b:number):number {
//     return a+b;
// }
// console.log(add(10,30));

// void function
// function greet():void{
//     console.log("welcome sonu");

// }
// greet();

// function introduce(name: string,age?: number):void {
//     console.log(name);
//     console.log(age);
// }
// introduce ("sonu");
// introduce("Rahul",20);

// object in  typescript
let student:{
    name:string;
    age:number;
    branch:string;
}={

    name:"SOnu",
    age:20,
    branch:"AI & DS"
};
console.log(student.name);
console.log(student.age);
