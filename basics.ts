//we can assign string numbers etc using any
let age: string | number = 10;
age = "10";
age = 10;

//generic type of array
let users: Array<string | number>;
users = [10, "pradeep"];
users = [10, 20];
users = ["pradeep", "Kushwaha"];

//option
let userRole: "admin" | "guest" | "editor" = "admin";
userRole = "guest";
console.log(userRole);

// use vars so lint doesn't mark them unused
console.log("age current value:", age);
console.log("users current value:", users.join(", "));
