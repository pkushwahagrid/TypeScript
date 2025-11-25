//Generics

function identity<Type>(val: Type): Type {
  return val;
}
//here return type in T so we have to return this type only;
//we can't return products directly
function getSearchProducts<T>(products: T[]): T {
  return products[2];
}
