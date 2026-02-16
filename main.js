function func1(a, b) {
  let c = (a * b) / 100;
  let d = a - c;
  return d;
}

let p1 = func1(101, 10);
let p2 = func1(400, 20);
let p3 = func1(500, 5);

console.log(p1);
console.log(p2);
console.log(p3);
