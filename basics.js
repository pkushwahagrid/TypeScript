//we can assign string numbers etc using any
var age = 10;
age = "10";
age = 10;
//generic type of array
var users;
users = [10, "pradeep"];
users = [10, 20];
users = ["pradeep", "Kushwaha"];
//option
var userRole = "admin";
userRole = "guest";
console.log(userRole);

// use vars so linter doesn't mark unused
console.log("age current value:", age);
console.log("users current value:", users.join(", "));
