// Bài tập 5:
console.log("-- Bài tập 5 --");
let numberA = 5;
let stringB = "5";

console.log("Kết quả numberA == stringB là:", numberA == stringB);
console.log("Kết quả numberA === stringB là:", numberA === stringB);

//Sử dụng confirm()
let isUnderstood = confirm("Bạn đã hiểu bài chưa?");
console.log("Xác nhận: ", isUnderstood);

// Bài tập 7:
console.log("-- Bài tập 7 --");
let attendance = 85;
let avgScore = 8;
let hasSpecialPermit = false;

console.log("Chuyên cần:", attendance + "%");
console.log("Điểm trung bình:", avgScore);
console.log("Giấy phép đặc biệt:", hasSpecialPermit);

if ((attendance > 80 && avgScore >= 5) || hasSpecialPermit) {
  console.log("Được dự thi");
} else {
  console.log("Không được dự thi");
}

// Bài tập 8:
console.log("-- Bài tập 8 --");

// cơ chế Hoisting
console.log("Giá trị của message trước khi khai báo:", message);
var message = "Hello";
console.log("Giá trị của message sau khi khai báo:", message);

// Phạm vi hàm:
function sayHello() {
  var job = "Kỹ sư IT";
  console.log("Bên trong hàm thấy job là:", job);
}
sayHello();

try {
  console.log("Bên ngoài hàm thử gọi job:", job);
} catch (error) {
  console.error("Lỗi Scope xuất hiện rồi!!!", error.message);
}

// Bài tập 9:
const ADMIN_USER = "hoanganh08";
const ADMIN_PASS = "admin123";

let usernameInput = prompt("Mời nhập tên đăng nhập:");
let passwordInput = prompt("Mời nhập mật khẩu:");

if (usernameInput === ADMIN_USER && passwordInput === ADMIN_PASS) {
  alert("Đăng nhập thành công! Chào mừng Hoàng Anh.");
  console.log("Trạng thái: Success");
} else {
  alert("Đăng nhập thất bại! Sai tên đăng nhập hoặc mật khẩu.");
  console.log("Trạng thái: Failed");
}

// Bài tập 10:
let numA = Number(prompt("nhập số thứ nhất (A):"));
let operator = prompt("nhập phép tính (+, -, *, /):");
let numB = Number(prompt("nhập số thứ hai (B):"));

let result;
let isValid = true;

if (operator === "+") {
  result = numA + numB;
} else if (operator === "-") {
  result = numA - numB;
} else if (operator === "*") {
  result = numA * numB;
} else if (operator === "/") {
  if (numB === 0) {
    alert("Lỗi: Không thể chia cho số 0 sếp ơi!");
    isValid = false;
  } else {
    result = numA / numB;
  }
} else {
  alert("Phép tính không hợp lệ rồi Anh ơi!");
  isValid = false;
}

if (isValid) {
  let outputMessage = `Kết quả của ${numA} ${operator} ${numB} là: ${result}`;

  alert(outputMessage);
  console.log(outputMessage);
}
