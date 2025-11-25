function add(a, b) {
  return a + b;
}
console.log(add(10, 12));
//functions with object
function createUser(_a) {
  var name = _a.name,
    active = _a.active;
  console.log("createUser -> name:", name, "active:", active);
}
createUser({ name: "pradeep", active: true });
//returning object
function createSome() {
  return { created: true };
}
createSome();
function printCoord(pt) {
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}
printCoord({ x: 100, y: 100 });
//arrays
var heros = [];
heros.push("Thor");
heros.push("Bat man");
console.log(heros);
//arrays with numbers
var heroPower = [];
heroPower.push(9001);
console.log("heroPower:", heroPower);
var userPower = [];
userPower.push({ name: "pradeep", active: true });
//unions using tuples--> order matter
var tuser = ["PD", 122, true];
// tuser = ["Pradeep", 121, true];
console.log(tuser);
