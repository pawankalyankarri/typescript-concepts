// let age :number = 40;
// if (age<50){
//     age+=10
//     console.log(age)
// }

// datatypes


// let mobile  = 1300;
// let name: string = 'raj';
// let male:boolean = true;

// console.log(name,mobile,male)

// let x;
// x = 10;
// x = 'abc'


//functions

// function display(x:string){
//     console.log(x)
// }
// display('hello world')

// arrays

// let arr:number[] = [50]
// console.log(arr)
// arr.push(10)
// console.log(arr)


// tuples

// let tupl : [number,string] = [1,'siva']
// tupl.push(10)
// console.log(tupl)
// console.log(typeof(tupl))


// function


// function square(num:number):string{
//     return 'num'
// }

// let res:string = square(5)
// console.log(res)

// function display(name:string){
//     console.log(name)
// }

// display('siva')

// function calculate(amount:number):number|undefined{
//     if (amount<50000){
//         return amount
//     }
  
// }

// console.log(calculate(80000))


// objects

// let obj:{id:number,name:string} = {id:1,name:''}
// console.log(obj)
// obj.name='siva'
// console.log(obj)


// any vs  unknown

// let x : any
// x = 10
// x = 'siv'
// x = true


// let y : unknown
// y = 10
// y = 'siva'

// if (typeof(y) == "string"){
//     console.log(y.toUpperCase())

// }

//array

// let names: readonly string[] = []
// names.push('siva','ravi')  // you can't do it is readonly
// console.log(names)



//object

// let details :{name:string,age:number,male:boolean} = {
//     name:'shaym',age:45,male:true
// }
// console.log(details)


// option properties


// let obj : {x:number, a ?:string} = {x:1}
// console.log(obj)


//enum


// enum statusCodes {
//     NotFound = 404,
//     success = 200,
//     badrequest = 400
// }

// console.log(statusCodes.NotFound)

// enum Directions {
//     east = 1,
//     west,
//     north,
//     south
// }

// console.log(Directions.south)


// interface

// interface Person {
//     name:string,
//     age : number,
//     mobile : number
// }

// let details :Person = {name:'siva',age:32,mobile:12345678}

// console.log(details)


// interface Employee extends Person {
//     eid : number
// }


// let emp : Employee = {name:'raju',age:33,mobile:98765,eid:2}

// console.log(emp)

// interface Employee {
//     name:string;
//     age:number
// }

// interface Hr extends Employee {
//     rights : string;
// }

// let emp : Hr = {
//     name:'chitti',
//     age : 3456,
//     rights :'special'
// }

// console.log(emp)