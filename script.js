// // console.log("Hello, World!",typeof "Hello, World!");//string//
// // console.log(123,typeof 123);//integer(number)//
// // console.log(12.23,typeof 12.23);//float(number)//
// // console.log(true,typeof true);//boolean//
// // console.log(false,typeof false);//boolean//

// // data type tee tang gan //


// //  x = 2
// //  console.log(x);

// apple ="apple"
// banana ="banana"
// orange ="orange"

// //สร้างตัวแปรเก็บร้อยค่า//
// fruit =["apple","banana","orange","grape","mango"]
// console.log(fruit);

// //index จำนวนนับ ทางคอมพิวเตอร์//
// //N ->  1 2 3 4 ,... //
// // INDEX -> 0 1 2 3 4 ,... //

// //EXAMPLE//
// console.log(fruit[4]);


// //dictionary (object) key: value//

// student ={"name":"moope","age":20,"major":"IT"}

// console.log(student["name"]);

// // console.log(student);
// // console.log(student.name);
// // console.log(student.age);
// // console.log(student.major)
// 


// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")


// //โปรแกรมเมอร์ไม่ทำ lazy sud sud//

// //MAKE GROUP FUNCTION//

// function greeting(){
//     //รับค่าจาก input//
//     name = document.getElementById("username").value
//     console.log("Hello " , name)

//     //เปลี่ยนข้อความใน h1//
//     greeting_text = document.getElementById("greeting-text")
//     greeting_text.innerText = "I miss you " + name
// }

//  x = 2
//  y = 3
//  console.log(x + y);
//  console.log(x - y);
//  console.log(x * y);
//  console.log(x / y);
//  console.log(x % y); //modulus หารเอาเศษ// 7/5 เหลือ เศษ 2

// console.log(x > y); //false
// console.log(x < y); //true
// console.log(x >= y); //false
// console.log(x <= y); //true
// console.log(x == y); //false
// console.log(x != y); //true


// x = "7"
// y = 7

// console.log(x, typeof x);
// console.log(y, typeof y);

// console.log(x == y); //false
// console.log(x === y); //true


// && = and
// console.log(true && true); //true
// console.log(true && false); //false
// console.log(false && true); //false
// console.log(false && false); //false
// || = or
// console.log(true || true); //true
// console.log(true || false); //true
// console.log(false || true); //true
// console.log(false || false); //false
// ! = not
// console.log(!true); //false
// console.log(!false); //true



// function greeting(){
//     //รับค่าจาก input//
//     number1 = document.getElementById("number1").value
//     number2 = document.getElementById("number2").value
//     console.log(Number(number1) + Number(number2))
// }


// money = 200

// if (money >= 150) {
//     console.log("Eat burger");
// } else if (money >= 100) {
//     console.log("Eat bread");
// } else {
//     console.log("Not enough money");
// }

//bmi = weigjht(kg) / height(m) * height(m)//

// weight = 70
// height = 1.75

// bmi = weight / (height * height)
// console.log(bmi);

// if (bmi < 30) {
//     console.log("Normal weight");
// }
// else if (bmi < 35) {
//     console.log("Overweight");
// }


user_input = ""
bot_input = ""


function UserInput() {
    user_input = document.getElementById("UserInput").value
    console.log(user_input)


}

function BotInput() {
    bot_input = Math.floor(Math.random() * 100) % 3
    console.log(bot_input)
}



function CompareBotAndUser() {
    // 0:Sheild 1:Bow 2:Sword//
    //sheild>bow//
    //bow>sword//
    //sword>sheild//
    if (user_input == bot_input) {
        console.log("Draw")
    } else if (user_input == 0 && bot_input == 1){
        console.log("User Win")
        //user sheild bot bow//
    } else if (user_input == 1 && bot_input == 2){
        console.log("User Win")
        //user bow bot sword//
    } else if (user_input == 2 && bot_input == 0){
        console.log("User Win")
        //user sword bot sheild//
    } else {
        console.log("You Lose")
    }
}



function PlayGame() {
    user_input = document.getElementById("UserInput").value
    console.log(user_input)

    bot_input = Math.floor(Math.random() * 100) % 3
    console.log(bot_input)

    // 0:Sheild 1:Bow 2:Sword//
    //sheild>bow//
    //bow>sword//
    //sword>sheild//
    if (user_input == bot_input) {
        console.log("Draw")
    } else if (user_input == 0 && bot_input == 1){
        console.log("User Win")
        //user sheild bot bow//
    } else if (user_input == 1 && bot_input == 2){
        console.log("User Win")
        //user bow bot sword//
    } else if (user_input == 2 && bot_input == 0){
        console.log("User Win")
        //user sword bot sheild//
    } else {
        console.log("You Lose")
    }
}