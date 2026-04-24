let balance = 0;

function appendValue(value) {
    document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function checkBalance() {
    document.getElementById('display').value = `Balance: $${balance}`;
}

function depositMoney() {
    let amount = parseFloat(document.getElementById('display').value);
    if (isNaN(amount) || amount <= 0) {
        alert('Invalid amount. Please enter a positive number.');
    } else {
        balance += amount;
        document.getElementById('display').value = `Deposited: $${amount}`;
    }
}

function withdrawMoney() {
    let amount = parseFloat(document.getElementById('display').value);
    if (isNaN(amount) || amount <= 0) {
        alert('Invalid amount. Please enter a positive number.');
    } else if (amount > balance) {
        alert('Insufficient balance.');
    } else {
        balance -= amount;
        document.getElementById('display').value = `Withdrawn: $${amount}`;
    }
}

function loan() {
    document.getElementById('display').value = 'Enter loan details on the right';
}

function calculateLoan() {
    let interestRate = parseFloat(document.getElementById('interestRate').value);
    let years = parseInt(document.getElementById('years').value);
    let loanAmount = parseFloat(document.getElementById('loanAmount').value);

    if (isNaN(interestRate) || isNaN(years) || isNaN(loanAmount) || interestRate <= 0 || years <= 0 || loanAmount <= 0) {
        alert('Invalid input. Please enter positive numbers.');
        return;
    }

    let monthlyInterestRate = interestRate / 100 / 12;
    let numberOfPayments = years * 12;
    let monthlyPayment = (loanAmount * monthlyInterestRate) / (1 - Math.pow(1 + monthlyInterestRate, -numberOfPayments));
    let totalPayment = monthlyPayment * numberOfPayments;

    document.getElementById('monthlyPayment').value = monthlyPayment.toFixed(2);
    document.getElementById('totalPayment').value = totalPayment.toFixed(2);
}

function reset() {
    document.getElementById('interestRate').value = '';
    document.getElementById('years').value = '';
    document.getElementById('loanAmount').value = '';
    document.getElementById('monthlyPayment').value = '';
    document.getElementById('totalPayment').value = '';
    document.getElementById('display').value = '';
    document.getElementById('receipt').value = '';
}

function printReceipt() {
    let receipt = `
    Interest Rate: ${document.getElementById('interestRate').value}%
    Number of Years: ${document.getElementById('years').value}
    Amount of Loan: $${document.getElementById('loanAmount').value}
    Monthly Payment: $${document.getElementById('monthlyPayment').value}
    Total Payment: $${document.getElementById('totalPayment').value}
    `;
    document.getElementById('receipt').value = receipt;
}
function Print(){
    let receiptContent = document.getElementById('receipt').value;
    if (receiptContent.trim() === '') {
        alert('No receipt to print.');
        return;
    }
    let printWindow = window.open('', '', 'width=600,height=400');
    printWindow.document.write('<pre>' + receiptContent + '</pre>');
    printWindow.document.close();
    printWindow.print();
}

function exit() {
    window.close();
}