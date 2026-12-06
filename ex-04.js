// --- Bài 1: Đếm từ 1 đến 100, khi số là 99 thì hiển thị thông báo đã hoàn thành ---
for (let i = 1; i <= 100; i++) {
  console.log("Đếm:", i);
  if (i === 99) {
    alert("Đã hoàn thành!");
  }
}

// --- Bài 2: Kiểm tra nhiệt độ nhập vào từ prompt() ---
let temp = Number(prompt("[Bài 2] Nhập nhiệt độ hiện tại:"));

if (Number.isNaN(temp)) {
  alert("[Bài 2] Vui lòng nhập nhiệt độ hợp lệ!");
} else if (temp > 100) {
  alert("[Bài 2] Nhiệt độ trên 100, vui lòng giảm nhiệt độ!");
} else if (temp < 20) {
  alert("[Bài 2] Nhiệt độ dưới 20, vui lòng tăng nhiệt độ!");
} else {
  alert(`[Bài 2] Nhiệt độ hiện tại (${temp}) đang ở mức ổn định.`);
}

// --- Bài 3: Hiển thị 20 số trong dãy Fibonacci đầu tiên ---
// Quy ước 2 số đầu tiên: 0, 1 (nếu bắt đầu từ 1, 1 thì đổi f0 = 1, f1 = 1)
let fib20 = [];
let f0 = 0;
let f1 = 1;

for (let i = 0; i < 20; i++) {
  fib20.push(f0);
  let next = f0 + f1;
  f0 = f1;
  f1 = next;
}
console.log("[Bài 3] 20 số Fibonacci đầu tiên:", fib20.join(", "));

// --- Bài 4: Tìm số đầu tiên trong dãy Fibonacci chia hết cho 5 ---
let aFib = 0;
let bFib = 1;
let firstDivBy5 = null;

while (true) {
  if (aFib !== 0 && aFib % 5 === 0) {
    firstDivBy5 = aFib;
    break;
  }
  let nextFib = aFib + bFib;
  aFib = bFib;
  bFib = nextFib;
}
console.log("[Bài 4] Số Fibonacci đầu tiên chia hết cho 5:", firstDivBy5);

// --- Bài 5: Tính tổng của 20 số đầu tiên trong dãy Fibonacci ---
let sumFib20 = 0;
for (let i = 0; i < fib20.length; i++) {
  sumFib20 += fib20[i];
}
console.log("[Bài 5] Tổng 20 số Fibonacci đầu tiên:", sumFib20);

// --- Bài 6: Tính tổng của 30 số chia hết cho 7 đầu tiên trong các số tự nhiên ---
// Các số tự nhiên chia hết cho 7: 0, 7, 14, 21, ...
let countDiv7 = 0;
let currentNum = 0;
let sumDiv7 = 0;

while (countDiv7 < 30) {
  if (currentNum % 7 === 0) {
    sumDiv7 += currentNum;
    countDiv7++;
  }
  currentNum++;
}
console.log("[Bài 6] Tổng 30 số tự nhiên chia hết cho 7 đầu tiên:", sumDiv7);

// --- Bài 7: FizzBuzz từ 1 đến 100 ---
let fizzBuzzOutput = [];

for (let n = 1; n <= 100; n++) {
  if (n % 3 === 0 && n % 5 === 0) {
    fizzBuzzOutput.push("FizzBuzz");
  } else if (n % 3 === 0) {
    fizzBuzzOutput.push("Fizz");
  } else if (n % 5 === 0) {
    fizzBuzzOutput.push("Buzz");
  } else {
    fizzBuzzOutput.push(n);
  }
}
console.log("[Bài 7] FizzBuzz:", fizzBuzzOutput.join(", "));