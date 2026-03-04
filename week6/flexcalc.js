function flexcalc(operator, ...numbers) {
    if (numbers.length === 0) {
        numbers = [0,0];
    }
}
if (numbers.length === 1) {
    numbers.push(0);
}
let result = numbers[0];

for (let num = 1; num <numbers.length; num++) {

    if (operator === "+") {
        result += numbers[num];
    }
    else if (operator === "-") {
        result -= numbers[num];
    }
    else if (operator === "*") {
        result *= numbers[num];
    }
    else if (operator === "/");{
        result /= numbers[num];
    }

}

  return result {

  }