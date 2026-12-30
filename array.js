const student=["name","rollno","colleage","age","course"]
console.log(student)
student.push("nirmal")
console.log(student)
student.unshift("011")
console.log(student)
student.pop("nirmal")
console.log(student)
console.log(student.length)
console.log("student")
student.shift("age")
const number=[1,2,3,4,5,6,7,8,9,10]
for(let i=0; i<=number.length-1;i++)
{
    console.log(number[i])
}
const fruits=["apple","mango","straberry","grapes"]
for(let i=0;i<=fruits.length-1;i++)
{
    console.log(fruits[i])
}
for(const fruit of fruits){
    console.log(fruits);
}
const number1=[1,2,3,4,5,6,7,8,9,10]
for(let i=1;i<=number.length;i++)
{
    if(i%2===0)
    {
     console.log(i+ "even")
    }else{
        console.log(i+ "odd")
    }
}
const number2=[1,2,3,4,5,6,7,8,9,10] 
for(let i=1;i<=number.length-1;i++)
{
    if(number[i]%2===0)
    {
        console.log(number[i] +"even");
    }
    
}

// y","grapes"]
// console.log(fruits.indexOf("mango"))const fruits2=["apple","mango","straberry"]
// console.log(fruits.indexOf("grapes"))

// const fruits2=fruits(2)
// fruits2[3]="grapes"
// console.log(fruits2)
// console.log(fruits)

// const fruits4=["apple","mango","straberry","grapes"]
// const fruit2=fruits.splice(2,2)
// console.log(fruits2)
// console.log(fruits)
let items=["pen","pencil","eraser","scale","sharpner"]
const items1=items.splice(2,2,"marker","rulere")
console.log(items1)
console.log(items)
 
let cube = [[[1, 2, 3], [4, 5, 6]], [[7, 8, 9], [10, 11, 12]]];
for(let i=0;i<=cube.length;i++){
    console.log(cube[i])
}for(let j=0;j<=cube[j]){ console.log(cube[j])}
