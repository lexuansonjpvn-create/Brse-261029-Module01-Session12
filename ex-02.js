// --- Bài 1: Chuyển từ độ C sang độ F ---
// Công thức: F = C * (9 / 5) + 32
let celsius = Number(prompt("[Bài 1] Nhập nhiệt độ (°C):"));

if (Number.isNaN(celsius)) {
  alert("[Bài 1] Vui lòng nhập số hợp lệ!");
} else {
  let fahrenheit = (celsius * 9) / 5 + 32;
  alert(`[Bài 1] ${celsius}°C = ${fahrenheit.toFixed(2)}°F`);
}

// --- Bài 2: Chuyển từ mét sang feet ---
// Quy đổi chuẩn: 1 m = 3.28084 ft (hoặc 3.280839895 ft)
let meters = Number(prompt("[Bài 2] Nhập độ dài (mét):"));

if (Number.isNaN(meters) || meters < 0) {
  alert("[Bài 2] Vui lòng nhập độ dài hợp lệ (>= 0)!");
} else {
  let feet = meters * 3.28084;
  alert(`[Bài 2] ${meters} m = ${feet.toFixed(2)} feet`);
}

// --- Bài 3: Tính diện tích hình vuông khi biết cạnh a ---
let sideSquare = Number(prompt("[Bài 3] Nhập cạnh a của hình vuông:"));

if (Number.isNaN(sideSquare) || sideSquare <= 0) {
  alert("[Bài 3] Cạnh hình vuông phải lớn hơn 0!");
} else {
  let areaSquare = sideSquare * sideSquare;
  alert(`[Bài 3] Diện tích hình vuông (a = ${sideSquare}) là: ${areaSquare}`);
}

// --- Bài 4: Tính diện tích hình chữ nhật khi biết 2 cạnh a, b ---
let rectA = Number(prompt("[Bài 4] Nhập cạnh a của hình chữ nhật:"));
let rectB = Number(prompt("[Bài 4] Nhập cạnh b của hình chữ nhật:"));

if (Number.isNaN(rectA) || Number.isNaN(rectB) || rectA <= 0 || rectB <= 0) {
  alert("[Bài 4] Hai cạnh a, b của hình chữ nhật phải lớn hơn 0!");
} else {
  let areaRect = rectA * rectB;
  alert(`[Bài 4] Diện tích hình chữ nhật là: ${areaRect}`);
}

// --- Bài 5: Tính diện tích tam giác vuông khi biết 2 cạnh kề a, b ---
let triA = Number(prompt("[Bài 5] Nhập cạnh góc vuông kề a:"));
let triB = Number(prompt("[Bài 5] Nhập cạnh góc vuông kề b:"));

if (Number.isNaN(triA) || Number.isNaN(triB) || triA <= 0 || triB <= 0) {
  alert("[Bài 5] Hai cạnh kề a, b của tam giác vuông phải lớn hơn 0!");
} else {
  let areaTri = (triA * triB) / 2;
  alert(`[Bài 5] Diện tích tam giác vuông là: ${areaTri}`);
}

// --- Bài 6: Giải phương trình bậc 1 (ax + b = 0) ---
let a1 = Number(prompt("[Bài 6 - ax + b = 0] Nhập hệ số a:"));
let b1 = Number(prompt("[Bài 6 - ax + b = 0] Nhập hệ số b:"));

if (Number.isNaN(a1) || Number.isNaN(b1)) {
  alert("[Bài 6] Vui lòng nhập hệ số hợp lệ!");
} else if (a1 === 0) {
  if (b1 === 0) {
    alert("[Bài 6] Phương trình có vô số nghiệm.");
  } else {
    alert("[Bài 6] Phương trình vô nghiệm.");
  }
} else {
  let x = -b1 / a1;
  alert(`[Bài 6] Phương trình có nghiệm duy nhất: x = ${x}`);
}

// --- Bài 7: Giải phương trình bậc 2 (ax^2 + bx + c = 0) ---
let a2 = Number(prompt("[Bài 7 - ax^2 + bx + c = 0] Nhập hệ số a:"));
let b2 = Number(prompt("[Bài 7 - ax^2 + bx + c = 0] Nhập hệ số b:"));
let c2 = Number(prompt("[Bài 7 - ax^2 + bx + c = 0] Nhập hệ số c:"));

if (Number.isNaN(a2) || Number.isNaN(b2) || Number.isNaN(c2)) {
  alert("[Bài 7] Vui lòng nhập đầy đủ hệ số hợp lệ!");
} else if (a2 === 0) {
  // Quy về phương trình bậc 1: bx + c = 0
  if (b2 === 0) {
    alert(c2 === 0 ? "[Bài 7] Phương trình có vô số nghiệm." : "[Bài 7] Phương trình vô nghiệm.");
  } else {
    alert(`[Bài 7] a = 0 nên phương trình có nghiệm: x = ${-c2 / b2}`);
  }
} else {
  let delta = b2 * b2 - 4 * a2 * c2;
  if (delta < 0) {
    alert("[Bài 7] Phương trình vô nghiệm (delta < 0).");
  } else if (delta === 0) {
    let x0 = -b2 / (2 * a2);
    alert(`[Bài 7] Phương trình có nghiệm kép: x1 = x2 = ${x0}`);
  } else {
    let sqrtDelta = Math.sqrt(delta);
    let x1 = (-b2 + sqrtDelta) / (2 * a2);
    let x2 = (-b2 - sqrtDelta) / (2 * a2);
    alert(`[Bài 7] Phương trình có 2 nghiệm phân biệt:\nx1 = ${x1}\nx2 = ${x2}`);
  }
}

// --- Bài 8: Kiểm tra xem một số nhập vào có phải là tuổi của một người không ---
// Đề bài: số nguyên nhỏ hơn 120 và lớn hơn 0
let ageInput = Number(prompt("[Bài 8] Nhập một số để kiểm tra tuổi:"));

if (Number.isInteger(ageInput) && ageInput > 0 && ageInput < 120) {
  alert(`[Bài 8] ${ageInput} là tuổi hợp lệ của một người.`);
} else {
  alert(`[Bài 8] ${ageInput} KHÔNG phải là tuổi của một người.`);
}