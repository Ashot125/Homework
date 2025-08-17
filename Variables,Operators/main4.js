/*
let var = 3;
var++;

Будет SyntaxError  потому что это ключевое слово
 и его не возможно исползоват с let
*/


/*
let userName = "sirun axjik";
console.log(username);

получиться ReferenceError  потому что тут разние перемение 
обявлено одно а визивается другое
*/


/*
const USER_TYPE = "admin";
USER_TYPE ="regular";
будет ошибка потому что  
после обявления константи не возможно его изменит
*/


/*
let 3name = "hehe";
console.log(name);

Во первих имие переменой нелзя начинат с цифри будет  SyntaxError
 и потом я визиваю name а у меня  толко 3name  тут будет ReferenceError

 */

/*
 2 ===3|| 2==="2"||2=="2"

 Правилний ответ 2 =="2" потому что 2 знака равно не сравнивает типи 
 и для него это виражение будет true
 */

/*
 1 && !null - undefined || 4 > 4

 !null >true
 true -undefined> 1 - NaN>NaN
 1&&NaN>NaN
 NaN || 4(true) > 4 
 */


/*
3<3<2 || !("2" +1/NaN) >

3 < 3 > false
false < 2 > 0 < 2 >true
1/NaN> NaN
"2" + NaN >"2NaN"
!("2NaN") > !(true) > false
true || false > true
 */

/*
 !typeof typeof 1 || 5 ==="5" || "կրեցիր"

typeof 1 > "number"
typeof "number" > "string"
!"string" > false

5 === "5">false
false||false|| "կրեցիր" > "կրեցիր"

*/

/*
"help" && typof(null + undefined)&& !3

ReferenceError
*/

/*
!1%4/2 || typeof false

!1 >false

false%4 >0%4>0

0/2 >0

typeof false "boolean"

0 || "boolean" >false ||"boolean" >"boolean"
*/

/*
let name = prompt("What is your name?");
alert(`Hello dear ${name}`);
*/

/*
let name1 = prompt("What is your favorite season?");

if(name1 ===  "winter"){
    alert("Take warm clothes")
}else if(name1 ===  "autumn"){
    alert("There are many colors outside")
}else if(name1 ===  "spring"){
    alert("Trees are blossoming")
}else if(name1 ===  "summer"){
    alert("You can go to the beach")
}else{
    alert("Sorry season does not exist")
}

*/
