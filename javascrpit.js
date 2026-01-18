// function person(name,age,city,address,dis)
// {
//     this.name = name;
//     this.age = age;
//     this.city = city;
//     this.address = address; 
//     this.dis = dis
// }

// const user1 =new  person ("umer","kolhapur",22,"pokhale","panhala");

// console.log(user1.name)
// console.log(user1.age);
// console.log(user1.city);
// console.log(user1.address);
// console.log(user1.dis);

// function outer(){
//     let count = 0;
//    function inner()
//    {
//     count++;
//     console.log(count);
//    }
//    return inner;
// }
// const counter = outer ();

// counter();
// counter();
// counter();

    // function demo()
    // {
    //     var count =0;
    //     if(true){
    //         var count = 10;
    //     }
    // console.log(count);
    // }
    // demo()

// console.log("Start");

// setTimeout(() => {
//     console.log("this is file runing...");
// },2000);

// console.log("END")

// for(let i = 1; i<=5; i++)
// {
//     console.log("hello word")
// }

// const fruits = ["Apple","banana","mango"];

// for(i=0; i<=fruits.length;i++)
// {
//     console.log(fruits[i]);
//     break;
// }

// let i=1;

// do{
//     console.log(i)
//     i++
// }
// while (i<=5);

// let number = 3;

// if(number % 2 === 0)
// {
//     console.log("Even");
// }
// else
// {
//     console.log("odd")
// }


// let day = 1;
// switch (day)
// {
//     case 1:
//      console.log("Monday");
//      break;
//      case 2:
//     console.log("tusday");
//     break;
//     case 3:
//     console.log("tharsday");
//     break;
//     default:
//     console.log("INvallid bay")
// }


// function getData(){
//     return new Promise((resolve) =>
//     {
//         setTimeout(()=>{
//             resolve("Data received after 2 seconds");
            
//         },2000)
//     })
// }

// getData().then((data) =>{
//     console.log(data)
   
// })
//  console.log("Start")


// class database
// {
//    constructor()
//    {
//     if (database.instance){
//         return database.instance;   
//     }

//     this.connection = "DB Connection";
//     database.instance =this;

//    }
// }
// const db1 = new  database();
// const db2 = new  database();


// console.log(db1 === db2);



// function demo(){
//     let count = 10;
//     console.log(count);
   
// }

// demo();

// const jsonData = '{"name":"Umer","age":22,"city":"kolahpur"}'

// const user = JSON.parse(jsonData)

// console.log(user.city);
// console.log(user.name);
// console.log(user.age);



// fetch("https://jsonplaceholder.typicode.com/users")
//   .then(response => response.json())
//   .then(data => {
//     console.log(data);
//   })
//   .catch(error => {
//     console.log("Error:", error);
//   });


// try{
//     let result = 10 /X
//     console.log(result);
// }
// catch(error)
// {
//     console.log("error occurred",error.message);
// }


// const person={
//     name:"umer",
//     age:22,
//     city:"kolahpur",
//     addresss:"pokhale",
//     greek:function(){
//          console.log("hello");
//     }
// }

// console.log(person.name);
// console.log(person.age)
// console.log(person.city)
// console.log(person.addresss)

// person.greek()



// function person(name,age,city){
//   this.name = name;
//   this.age = age;
//   this.city = city;

// }
// const user1 = new person("umer",22,"kolhapur");

// console.log(user1.age)
// console.log(user1.city)
// console.log(user1.name)


// const mypromisse = new Promise((resolve,reject) =>{
//     resolve("Promisses  resolved Successfully..")
// });

// mypromisse.then((result) =>{
//     console.log(result);
// });


// async function demo ()
// {
//     return "Hello Umer";
// }
// demo().then(res =>console.log(res));

// let number = [1,2,3,4];

// let square = number.map(num => num * num);

// console.log(square)


// let arr = ["apple","banana","maongo"]

// for(let n of arr){
// console.log(n)

// }

// let nums = [10, 20, 30];

// for (let n of nums) {
//   console.log(n);
// }

// let obj1 = {
//   name: "Umer",
//   address: {
//     city: "Kolhapur"
//   }
// };

// // Shallow copy
// let obj2 = { ...obj1 };

// obj2.name = "Ali";
// obj2.address.city = "Pune";

// console.log(obj1.address.city); 


let arr =[1,2,3,4];

let sum = arr.reduce((total, num) =>{
    return total + num;
},0)

console.log(sum)

