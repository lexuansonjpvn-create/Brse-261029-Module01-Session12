const targetCount = 20; // Số lượng số nguyên tố cần hiển thị
let count = 0;          // Đếm số lượng số nguyên tố đã tìm thấy
let number = 2;         // Số bắt đầu kiểm tra (2 là số nguyên tố nhỏ nhất)
let primes = [];        // Lưu danh sách 20 số nguyên tố đầu tiên

while (count < targetCount) {
  let isPrime = true;

  // Chỉ cần kiểm tra ước từ 2 đến căn bậc hai của number
  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    primes.push(number);
    count++;
  }

  number++;
}

console.log(`20 số nguyên tố đầu tiên:`, primes.join(", "));