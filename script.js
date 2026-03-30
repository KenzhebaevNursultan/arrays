// array - object
const home = [
  { id: 1, user: "Asan" },
  { id: 2, user: "Bekzat" },
];

// console.log(home);
// console.log(home.length, "length");

let list = [1, 2, 3, 4];
list[2] = true;
list[3] = { id: 1, user: "Asan" };
list[4] = 5;
list[5] = "Ширин";

console.log(list.at(list.length - 3));
// {} {} {}
console.clear();
// масивдин методтору
// push - аягына кошот
// cars.push("audi", "BMW");
// pop - аягынан алат (удаляет)
// cars.pop();
const cars = ["toyota", "audi", "BMW", "mersedes"];
// shift удаляет с начала
cars.shift();
cars.unshift("tesla", "porsh");
console.clear();

const user = ["Asan"];
const copy = Object.assign([], user);
const stucturedCopy = structuredClone(user);
const triTochki = [...user];

copy[0] = "Uson";
console.log(user, "user");
console.log(copy, "copy");
console.log(stucturedCopy, "stucturedCopy");
console.clear();

const numbers = [10, 20, 30, 10, 10, 10, 10, 10];
let total = 0;
for (let i = 0; i < numbers.length; i++) {
  total = total + numbers[i];
}

const nums = [10, 10, 10, 10, 10, "10", "10", true];
let totalsX = 0;
for (let x = 0; x < nums.length; x++) {
  if (typeof nums[x] === "number") {
    totalsX = totalsX + nums[x];
  }
}
console.log(totalsX);
console.clear();

const fruits = ["banana", "banana", "apple", "apple", "banana", "banana"];

let bananaCount = 0;
let appleCount = 0;
for (let y = 0; y < fruits.length; y++) {
  if (fruits[y] === "banana") {
    bananaCount++;
  }
  if (fruits[y] === "apple") {
    appleCount++;
  }
}
console.log(bananaCount);
console.log(appleCount);
console.clear();

const balls = [2, 2, 2, 2, 5, 3, 4, 5, 5, 5, 5, 5, 5, 5, 5];
// -10 - 2
// +10 - 5
// +5 - 3
// +8 - 4
let myMoney = 0;
for (let z = 0; z < balls.length; z++) {
  const ball = balls[z];
  //   if (ball === 2) {
  //     myMoney = myMoney - 10;
  //   } else if (ball === 5) {
  //   } else if (ball === 4) {
  //   } else {
  //     myMoney = myMoney + 5;
  //   }

  switch (ball) {
    case 2:
      myMoney = myMoney - 10;
      break;
    case 3:
      myMoney = myMoney + 5;
      break;
    case 4:
      myMoney = myMoney + 8;
      break;
    case 5:
      myMoney = myMoney + 10;
      break;
    default:
      myMoney;
  }
}
console.log(myMoney);
