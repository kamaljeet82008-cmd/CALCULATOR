let button = document.querySelectorAll(".btn");
console.log(button);
let screen = document.querySelector(".display input");
let total = 0;
let current = "";
let operator = null;
// Buttons
let a_c = button[0];
let del = button[1];
let b_7 = button[4];
let b_8 = button[5];
let b_9 = button[6];
let b_4 = button[8];
let b_5 = button[9];
let b_6 = button[10];
let b_1 = button[12];
let b_2 = button[13];
let b_3 = button[14];
let b_0 = button[16];
let b_00 = button[17];
let b_dot = button[18];
let opera_add = button[15];
let opera_sub = button[11];
let opera_mul = button[7];
let opera_div = button[3];
let opera_equal = button[19];
a_c.addEventListener("click", () => {
    screen.value = "";
    current = "";
    operator = null;
});
del.addEventListener("click", () => {
    current = current.slice(0, -1);
    screen.value = screen.value.slice(0, -1);
});
b_00.addEventListener("click", () => {
    current += b_00.value;
    console.log(current);
    screen.value += b_00.value;
});


b_1.addEventListener("click", () => {
    current += b_1.value;
    console.log(current);
    screen.value += b_1.value;
    
    
});

b_2.addEventListener("click", () => {
    current += b_2.value;
    console.log(current);
    screen.value += b_2.value;
});

b_3.addEventListener("click", () => {
    current += b_3.value;
    console.log(current);
    screen.value += b_3.value;
});

b_4.addEventListener("click", () => {
    current += b_4.value;
    console.log(current);
    screen.value += b_4.value;
});

b_5.addEventListener("click", () => {
    current += b_5.value;
    console.log(current);
    screen.value += b_5.value;
});

b_6.addEventListener("click", () => {
    current += b_6.value;
    console.log(current);
    screen.value += b_6.value;
});

b_7.addEventListener("click", () => {
    current += b_7.value;
    console.log(current);
    screen.value += b_7.value;
});

b_8.addEventListener("click", () => {
    current += b_8.value;
    console.log(current);
    screen.value += b_8.value ;
});

b_9.addEventListener("click", () => {
    current += b_9.value;
    console.log(current);
    screen.value += b_9.value;
});

b_0.addEventListener("click", () => {
    current += b_0.value;
    console.log(current);
    screen.value +=current;
});
opera_add.addEventListener("click", () => {
    if (operator == null) {
        total = Number(current);
        
    }
    else if (operator == "+") {
        total = total + Number(current);
    }
    else if (operator == "-") {
        total = total - Number(current);
    }
    else if (operator == "*") {
        total = total * Number(current);
    }
    else if (operator == "/") {
        total = total / Number(current);
    }
    current = "";
    operator = "+";
    screen.value += operator;
    console.log(operator);
   
    
});


opera_sub.addEventListener("click", () => {

    if (operator == null) {
        total = Number(current);
    }
    else if (operator == "-") {
        total = total - Number(current);
    }
    else if (operator == "*") {
        total = total * Number(current);
    }
    else if (operator == "/") {
        total = total / Number(current);
    }
    else if (operator == "+") {
        total = total + Number(current);
    }
    current = "";
    operator = "-";
    screen.value += operator;
    console.log(operator);
});


opera_mul.addEventListener("click", () => {

    if (operator == null) {
        total = Number(current);
    }
    else if (operator == "*") {
        total = total * Number(current);
    }
    else if (operator == "+") {
        total = total + Number(current);
    }
    else if (operator == "-") {
        total = total - Number(current);
    }
    else if (operator == "/") {
        total = total / Number(current);
    }
    current = "";
    operator = "*";
    screen.value += operator;
    console.log(operator);
});


opera_div.addEventListener("click", () => {

    if (operator == null) {
        total = Number(current);
    }
    else if (operator == "/") {
        total = total / Number(current);
    }
    else if (operator == "*") {
        total = total * Number(current);
    }
    else if (operator == "+") {
        total = total + Number(current);
    }
    else if (operator == "-") {
        total = total - Number(current);
    }
    current = "";
    operator = "/";
    screen.value += operator;
    console.log(operator);
});
opera_equal.addEventListener("click", () => {

    if (operator == "+") {
        total = total + Number(current);
    }
    else if (operator == "-") {
        total = total - Number(current);
    }
    else if (operator == "*") {
        total = total * Number(current);
    }
    else if (operator == "/") {
        total = total / Number(current);
    }
    
        total = eval(screen.value);
        console.log("RESULT =", total);
        screen.value = total;
        current = "";
        operator = null;


});

