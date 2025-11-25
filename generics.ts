//Generics

function identity<Type>(val: Type): Type {
  return val;
}
//here return type in T so we have to return this type only;
//we can't return products directly
function getSearchProducts<T>(products: T[]): T {
  return products[2];
}

// using the generic functions to avoid unused warnings
const idStr = identity<string>("hello world");
console.log("identity example:", idStr);

const numbers = [10, 20, 30, 40];
const result = getSearchProducts<number>(numbers);
console.log("getSearchProducts example (third item):", result);
