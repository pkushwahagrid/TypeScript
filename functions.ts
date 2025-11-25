function add(a: number, b: number): number {
  return a + b;
}
console.log(add(10, 12));

//functions with object
function createUser({ name, active }: { name: string; active: boolean }) {
  console.log("createUser -> name:", name, "active:", active);
}
createUser({ name: "pradeep", active: true });

//returning object
function createSome(): object {
  // return a simple object to avoid banned `{}` type
  return { created: true };
}
createSome();

//type alias
type Point = {
  x: number;
  y: number;
};

function printCoord(pt: Point) {
  console.log("The coordinate's x value is " + pt.x);
  console.log("The coordinate's y value is " + pt.y);
}

printCoord({ x: 100, y: 100 });

//arrays
const heros: string[] = [];
heros.push("Thor");
heros.push("Bat man");
console.log(heros);

//arrays with numbers
const heroPower: Array<number> = [];
heroPower.push(9001);
console.log("heroPower:", heroPower);
//User defined type
type User = {
  name: string;
  active: boolean;
};
const userPower: User[] = [];
userPower.push({ name: "pradeep", active: true });

//unions using tuples--> order matter
let tuser: [string, number, boolean] = ["PD", 122, true];
tuser = ["Pradeep", 121, true];
console.log(tuser);
