let balance = 1000;


function getAmount() {
    let amount = document.getElementById("amount").value;
    amount = Number(amount);

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter valid amount!");
        return null;
    }

    return amount;
}




/*function withdraw() {
    let amount = prompt("Enter amount to withdraw:");
    amount = Number(amount);

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter valid amount!");
        return;
    }

    if (amount <= balance) {
        balance -= amount;
        alert("Withdraw successful! Remaining balance: " + balance);
    } else {
        alert("Insufficient balance!");
    }
}*/


function withdraw() {
    let amount = getAmount();
    if (amount === null) return;

    if (amount <= balance) {
        balance -= amount;
        alert("Withdraw successful! Remaining balance: " + balance);
    } else {
        alert("Insufficient balance!");
    }
}



/*function deposit() {
    let amount = prompt("Enter amount to deposit:");

    amount = Number(amount);

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter valid amount!");
        return;
    }

    balance += Number(amount);
    alert("Deposit successful! Current balance: " + balance);
}*/


function deposit() {
    let amount = getAmount();
    if (amount === null) return;

    balance += amount;
    alert("Deposit successful! Current balance: " + balance);
}




function enquiry() {
    alert("Current Balance: " + balance);
}