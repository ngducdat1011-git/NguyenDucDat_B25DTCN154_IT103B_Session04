let sum = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0) {
        alert("Fizz");
        sum+=i;
    } else if (i % 5 === 0) {
        alert("Buzz");
    } else {
        console.log("FizzBuzz");
    }
    alert(`Tổng các số in ra chữ Fizz là ${sum}`)
}