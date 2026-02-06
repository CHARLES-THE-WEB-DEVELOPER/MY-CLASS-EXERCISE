function my_function(user) {
    console.log(user + "Hello, World!");
}

my_function("charles");

const my_func = function() {
    console.log("This is an anonymous function assigned to a variable.");
}

const add = function(a, b, c) {    
    console.log(a + b + c);
}  

my_func(2, 3, 4);
console.log(add(2, 3, 4));

const plus = function(a, b, c) {    
    return a + b + c;
}
total = add();
console.log(total)