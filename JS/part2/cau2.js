let bill = 125
let tip
let total
const calcTip = (bill) => {
    return bill < 50 & bill > 300 ? bill * 0.2 : bill * 0.15
}

console.log(calcTip(bill))