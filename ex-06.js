let userName = "";
let userAge = null;
let isExited = false;

const outputBox = document.getElementById("outputBox");
const statusBadge = document.getElementById("statusBadge");
const runLoopBtn = document.getElementById("runLoopBtn");
const clearOutputBtn = document.getElementById("clearOutputBtn");
const menuButtons = document.querySelectorAll(".menu-item");

const MENU_TEXT =
  "=== MENU LUYỆN TẬP TỔNG HỢP ===\n" +
  "1. Nhập tên của người dùng\n" +
  "2. Nhập tuổi của người dùng\n" +
  "3. In tên và tuổi của người dùng\n" +
  "4. In bảng cửu chương của một số\n" +
  "5. Kiểm tra số nhập vào là số chẵn hay lẻ\n" +
  "6. Tính tổng các số từ 1 đến N\n" +
  "7. In các số trong một dãy\n" +
  "8. Kiểm tra số nguyên tố\n" +
  "9. In chuỗi đảo ngược\n" +
  "10. Thoát khỏi chương trình";

function showResult(message) {
  outputBox.textContent = message;
  console.log(message);
}

function setStatus(text, exited = false) {
  statusBadge.textContent = text;
  statusBadge.classList.toggle("exited", exited);
}

function isPrimeNumber(num) {
  if (!Number.isInteger(num) || num < 2) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

function handleChoice(choice) {
  if (isExited && choice !== 10) {
    showResult(
      "Chương trình đã thoát (Lựa chọn 10). Hãy bấm 'Chạy vòng lặp Menu' hoặc tải lại trang để bắt đầu lại."
    );
    return;
  }

  switch (choice) {
    case 1: {
      const inputName = prompt("Lựa chọn 1: Nhập tên của người dùng:");
      if (inputName === null || inputName.trim() === "") {
        showResult("Lựa chọn 1: Tên không được để trống.");
        return;
      }
      userName = inputName.trim();
      showResult(`Lựa chọn 1: Đã lưu tên người dùng -> "${userName}"`);
      break;
    }

    case 2: {
      const rawAge = prompt("Lựa chọn 2: Nhập tuổi của người dùng:");
      const parsedAge = Number(rawAge);
      if (rawAge === null || rawAge.trim() === "" || !Number.isInteger(parsedAge) || parsedAge <= 0) {
        showResult("Lựa chọn 2: Vui lòng nhập tuổi là số nguyên dương hợp lệ.");
        return;
      }
      userAge = parsedAge;
      showResult(`Lựa chọn 2: Đã lưu tuổi người dùng -> ${userAge} tuổi`);
      break;
    }

    case 3: {
      const displayName = userName || "(Chưa nhập tên)";
      const displayAge = userAge !== null ? `${userAge} tuổi` : "(Chưa nhập tuổi)";
      showResult(`Lựa chọn 3 - Thông tin người dùng:\n- Tên: ${displayName}\n- Tuổi: ${displayAge}`);
      break;
    }

    case 4: {
      const rawN = prompt("Lựa chọn 4: Nhập số cần in bảng cửu chương (1 - 10):");
      const n = Number(rawN);
      if (rawN === null || rawN.trim() === "" || Number.isNaN(n)) {
        showResult("Lựa chọn 4: Vui lòng nhập một số hợp lệ.");
        return;
      }
      let tableLines = `Lựa chọn 4 - Bảng cửu chương ${n}:\n`;
      for (let i = 1; i <= 10; i++) {
        tableLines += `${n} x ${i} = ${n * i}\n`;
      }
      showResult(tableLines.trimEnd());
      break;
    }

    case 5: {
      const rawNum = prompt("Lựa chọn 5: Nhập một số nguyên để kiểm tra chẵn/lẻ:");
      const num = Number(rawNum);
      if (rawNum === null || rawNum.trim() === "" || !Number.isInteger(num)) {
        showResult("Lựa chọn 5: Vui lòng nhập một số nguyên hợp lệ.");
        return;
      }
      const parity = num % 2 === 0 ? "số chẵn" : "số lẻ";
      showResult(`Lựa chọn 5: Số ${num} là ${parity}.`);
      break;
    }

    case 6: {
      const rawLimit = prompt("Lựa chọn 6: Nhập số nguyên dương N để tính tổng từ 1 đến N:");
      const limitN = Number(rawLimit);
      if (rawLimit === null || rawLimit.trim() === "" || !Number.isInteger(limitN) || limitN < 1) {
        showResult("Lựa chọn 6: Vui lòng nhập số nguyên N >= 1.");
        return;
      }
      let sum = 0;
      for (let i = 1; i <= limitN; i++) {
        sum += i;
      }
      showResult(`Lựa chọn 6: Tổng các số từ 1 đến ${limitN} là: ${sum}`);
      break;
    }

    case 7: {
      const sequenceInput = prompt(
        "Lựa chọn 7: Nhập dãy số (cách nhau bởi dấu phẩy hoặc dấu cách, ví dụ: 3, 8, 12, 5):"
      );
      if (sequenceInput === null || sequenceInput.trim() === "") {
        showResult("Lựa chọn 7: Bạn chưa nhập dãy số nào.");
        return;
      }
      const tokens = sequenceInput.split(/[\s,]+/).filter(Boolean);
      const numbers = tokens.map(Number);
      if (numbers.length === 0 || numbers.some((item) => Number.isNaN(item))) {
        showResult("Lựa chọn 7: Dãy số chứa giá trị không hợp lệ.");
        return;
      }
      showResult(
        `Lựa chọn 7 - Các số trong dãy (${numbers.length} phần tử):\n${numbers.join(", ")}`
      );
      break;
    }

    case 8: {
      const rawPrime = prompt("Lựa chọn 8: Nhập số nguyên cần kiểm tra số nguyên tố:");
      const primeCandidate = Number(rawPrime);
      if (rawPrime === null || rawPrime.trim() === "" || !Number.isInteger(primeCandidate)) {
        showResult("Lựa chọn 8: Vui lòng nhập một số nguyên hợp lệ.");
        return;
      }
      const resultText = isPrimeNumber(primeCandidate)
        ? `${primeCandidate} LÀ số nguyên tố.`
        : `${primeCandidate} KHÔNG phải là số nguyên tố.`;
      showResult(`Lựa chọn 8: ${resultText}`);
      break;
    }

    case 9: {
      const textInput = prompt("Lựa chọn 9: Nhập chuỗi cần đảo ngược:");
      if (textInput === null) {
        showResult("Lựa chọn 9: Đã hủy nhập chuỗi.");
        return;
      }
      let reversed = "";
      for (let i = textInput.length - 1; i >= 0; i--) {
        reversed += textInput[i];
      }
      showResult(`Lựa chọn 9:\n- Chuỗi gốc: "${textInput}"\n- Chuỗi đảo ngược: "${reversed}"`);
      break;
    }

    case 10: {
      isExited = true;
      setStatus("Đã thoát", true);
      showResult("Lựa chọn 10: Thoát khỏi chương trình. Tạm biệt!");
      break;
    }

    default: {
      showResult("Lựa chọn không hợp lệ! Vui lòng nhập số từ 1 đến 10.");
      break;
    }
  }
}

function runMenuLoop() {
  isExited = false;
  setStatus("Đang chạy vòng lặp", false);

  while (!isExited) {
    const rawChoice = prompt(`${MENU_TEXT}\n\nNhập lựa chọn của bạn (1 - 10):`);
    if (rawChoice === null) {
      isExited = true;
      setStatus("Đã thoát", true);
      showResult("Bạn đã hủy hộp thoại menu. Chương trình kết thúc.");
      break;
    }
    const choice = Number(rawChoice.trim());
    handleChoice(choice);
  }
}

menuButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const choice = Number(button.dataset.choice);
    handleChoice(choice);
  });
});

runLoopBtn.addEventListener("click", runMenuLoop);

clearOutputBtn.addEventListener("click", () => {
  showResult("Đã xóa màn hình kết quả.");
});