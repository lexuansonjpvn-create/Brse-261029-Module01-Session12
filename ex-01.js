// --- Bài 1: Kiểm tra a có chia hết cho b hay không ---
let a = Number(prompt("[Bài 1] Nhập số a:"));
let b = Number(prompt("[Bài 1] Nhập số b:"));

if (Number.isNaN(a) || Number.isNaN(b)) {
  alert("[Bài 1] Vui lòng nhập số hợp lệ!");
} else if (b === 0) {
  alert("[Bài 1] Không thể chia hết cho 0!");
} else if (a % b === 0) {
  alert(`[Bài 1] ${a} chia hết cho ${b}`);
} else {
  alert(`[Bài 1] ${a} KHÔNG chia hết cho ${b}`);
}

// --- Bài 2: Kiểm tra tuổi vào học lớp 10 ---
let age = Number(prompt("[Bài 2] Nhập tuổi học sinh:"));

if (Number.isNaN(age) || age <= 0) {
  alert("[Bài 2] Tuổi nhập vào không hợp lệ!");
} else if (age < 15) {
  alert(`[Bài 2] Tuổi ${age}: Không đủ điều kiện vào học lớp 10.`);
} else {
  console.log(`[Bài 2] Tuổi ${age}: Đủ điều kiện vào học lớp 10.`);
}

// --- Bài 3: Kiểm tra số nguyên lớn hay nhỏ hơn 0 ---
let num = Number(prompt("[Bài 3] Nhập một số nguyên bất kỳ:"));

if (Number.isNaN(num)) {
  console.log("[Bài 3] Vui lòng nhập một số nguyên hợp lệ!<br>");
} else if (num > 0) {
  console.log(`[Bài 3] Số ${num} lớn hơn 0.<br>`);
} else if (num < 0) {
  console.log(`[Bài 3] Số ${num} nhỏ hơn 0.<br>`);
} else {
  console.log("[Bài 3] Số bạn nhập bằng 0.<br>");
}

// --- Bài 4: Tìm giá trị lớn nhất của 3 số nguyên ---
let n1 = Number(prompt("[Bài 4] Nhập số nguyên thứ nhất:"));
let n2 = Number(prompt("[Bài 4] Nhập số nguyên thứ hai:"));
let n3 = Number(prompt("[Bài 4] Nhập số nguyên thứ ba:"));

if (Number.isNaN(n1) || Number.isNaN(n2) || Number.isNaN(n3)) {
  alert("[Bài 4] Vui lòng nhập đủ 3 số nguyên hợp lệ!");
} else {
  let max = n1;
  if (n2 > max) {
    max = n2;
  }
  if (n3 > max) {
    max = n3;
  }
  alert(`[Bài 4] Giá trị lớn nhất trong 3 số là: ${max}`);
}

// --- Bài 5: Xếp hạng học lực ---
let testScore = Number(prompt("[Bài 5] Nhập điểm bài kiểm tra:"));
let midtermScore = Number(prompt("[Bài 5] Nhập điểm thi giữa kỳ:"));
let finalScore = Number(prompt("[Bài 5] Nhập điểm thi cuối kỳ:"));

if (
  Number.isNaN(testScore) ||
  Number.isNaN(midtermScore) ||
  Number.isNaN(finalScore)
) {
  alert("[Bài 5] Vui lòng nhập điểm hợp lệ!");
} else {
  let avgScore = (testScore + midtermScore + finalScore) / 3;
  let rank = "";

  if (avgScore >= 9) {
    rank = "Xuất Sắc";
  } else if (avgScore >= 8) {
    rank = "Giỏi";
  } else if (avgScore >= 6.5) {
    rank = "Khá";
  } else if (avgScore >= 5) {
    rank = "Trung Bình";
  } else {
    rank = "Yếu";
  }

  alert(`[Bài 5] Điểm trung bình: ${avgScore.toFixed(2)} - Học lực: ${rank}`);
}