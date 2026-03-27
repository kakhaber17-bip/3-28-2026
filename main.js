function array_Clone(arr) {
  return arr.map(item => 
    Array.isArray(item) ? array_Clone(item) : item
  );
}

console.log(array_Clone([1,2,4,0]));
console.log(array_Clone([1,2,[4,0]]));