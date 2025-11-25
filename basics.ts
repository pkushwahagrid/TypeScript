//we can assign string numbers etc using any
let age: any = 10;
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
