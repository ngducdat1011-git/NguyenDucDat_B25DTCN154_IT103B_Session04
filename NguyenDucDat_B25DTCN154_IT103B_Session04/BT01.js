let n = +prompt("Nhập vào một số nguyên");
if (n % 2 == 0) {
    console.log(`Số ${n} là số chẵn`);
} else {
    console.log(`Số ${n} là số lẻ`);
}
if (n > 0) {
    for (let i = 1; i < n; i++) {
        alert(`Dãy số từ 1 đến n là ${i}`);
    }
} else if (n <= 0) {
    alert("giá trị không hợp lệ để tạo dãy số");
}
