let array=[10,265,365,799,58];
let array2=[10,"vygb",true,null,undefined];
let stud=["Flora",22,"Jecrc","MCA",true,22];
console.log(array);
console.log(array2);
delete stud[2]
console.log(stud);


let student={
    name:"Flora",
    age:22,
    college: "Jecrc"

};

console.log(student);
console.log(student.name);
student.name="Florence";
console.log(student.name);
delete student.college
console.log(student);




function add(){
    let a=10;
    let b=20;
    console.log(a+b);
}
add()
add()

//named fun
function sub(a,b=5){
    console.log(a-b);
    return a-b
}
// sub(10)
console.log(sub(10))
// console.log(a(10,10));

//anomous fun
let a= function (){
    console.log("hii");
    // return 10
}
// console.log(a());
a();

(function(){
    console.log("Helloooooo");
}())

/*
declaration
initialization
re declaration
re initialization
dec+int in same line
dec+int in diff line
redec +reint in same lines
redec +reint in diff lines

*/

/*
var
let
const
*/
//var

var a;  //declaration
a=5;   //initialization
var a;   //re declaration
a=20;  //re initialization
var b=2; //declaration +init same line
var c;  //dec +init in diff lines
c=1;
var c=4; //re dec+re init in same line
var c;// re dec+ re init in diff lines
c=7;

console.log(a,b,c);

//let

 let d; //init
 d=10; //dec
 d=20;  //re dec is not allowed ,re init
 let e=21; //dec+init in same lines
 let f; //dec+ init in diff lines
 f=45;
  console.log(d,e,f);

//const

const g=15; //dec+init 

console.log(g);

