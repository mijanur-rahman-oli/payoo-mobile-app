let pinValue = 1234;

// add-money-section

document.getElementById("addMoney").addEventListener("click", function (event) {
    event.preventDefault();

    const bank = document.getElementById("bank").value;
    const accountNumber = document.getElementById("account-number").value;
    const amount = parseInt(document.getElementById("add-amount").value);
    const pin = document.getElementById("add-pin").value;
    const availableBalance = parseInt(document.getElementById("available-balance").innerText);

    if (accountNumber.length < 11) {
        alert("Please provide a valid account number");
        return;
    }
    if (pin != pinValue) {
        alert("Enter correct pin");
        return;
    }
    const totalBalance = amount + availableBalance;
    document.getElementById("available-balance").innerText = totalBalance;

});



// cashout-section

document.getElementById("withDraw").addEventListener("click", function (event) {
    event.preventDefault();

    const agentNumber = document.getElementById("agent-number").value;
    const withdrawAmount = document.getElementById("withdraw-amount").value;
    const pinNumber = document.getElementById("pin-number").value;

    const availableBalance = parseInt(document.getElementById("available-balance").innerText);

    if (agentNumber.length < 11) {
        alert("Please provide a valid account number");
        return;
    }
    if (withdrawAmount > availableBalance) {
        alert("Insufficient Balance");
        return;
    }
    if (pinNumber != pinValue) {
        alert("Enter correct pin");
        return;
    }
    const totalBalanceAfter = availableBalance - withdrawAmount;
    document.getElementById("available-balance").innerText = totalBalanceAfter;


})


// Transfer Money Section

document.getElementById("TransferMoney").addEventListener("click", function (event) {
    event.preventDefault();

    const accountNumber = document.getElementById("user-account-number").value;
    const TransferAmount = document.getElementById("transfer-amount").value;
    const pinNumber = document.getElementById("transfer-pin").value;

    const availableBalance = parseInt(document.getElementById("available-balance").innerText);

    if (accountNumber.length < 11) {
        alert("Please provide a valid account number");
        return;
    }
    if (TransferAmount > availableBalance) {
        alert("Insufficient Balance");
        return;
    }
    if (pinNumber != pinValue) {
        alert("Enter correct pin");
        return;
    }
    const totalBalanceAfter = availableBalance - TransferAmount;
    document.getElementById("available-balance").innerText = totalBalanceAfter;


})


// Get Bonus

const bonusCoupon = 1111;
let bonusUsed = false;

document.getElementById("getBonus").addEventListener("click", function () {
    const couponCode = parseInt(document.getElementById("get-bonus-coupon").value);
    const availableBalance = parseInt(document.getElementById("available-balance").innerText);
    
 if (bonusUsed){
        alert("Already used coupon");
        return;
    }

    if (couponCode === bonusCoupon) {
     const bonusAmount = availableBalance * 20 / 100;
        const totalBalanceAfter = availableBalance + bonusAmount;
        document.getElementById("available-balance").innerText = totalBalanceAfter;

        bonusUsed = true;
        alert("Coupon redeems successfully");
    }

    else {
        alert("Invlid Coupon");
    }



})



// Pay bill Section

document.getElementById("payBill").addEventListener("click", function (event) {
    event.preventDefault();

    const accountNumber = document.getElementById("biller-account-number").value;
    const billAmount = document.getElementById("pay-bill-amount").value;
    const pinNumber = document.getElementById("biller-pin").value;

    const availableBalance = parseInt(document.getElementById("available-balance").innerText);

    if (accountNumber.length < 11) {
        alert("Please provide a valid account number");
        return;
    }
    if (billAmount > availableBalance) {
        alert("Insufficient Balance");
        return;
    }
    if (pinNumber != pinValue) {
        alert("Enter correct pin");
        return;
    }
    const totalBalanceAfter = availableBalance - billAmount;
    document.getElementById("available-balance").innerText = totalBalanceAfter;
})










// toggle section

document.getElementById("add-button").addEventListener("click", function () {
    document.getElementById("add-money-section").style.display = "block";
    document.getElementById("cashout-section").style.display = "none";
    document.getElementById("transfer-money-section").style.display = "none";
    document.getElementById("pay-bill-section").style.display = "none";
    document.getElementById("get-bonus-section").style.display = "none";

})

document.getElementById("cashOut-button").addEventListener("click", function () {
    document.getElementById("cashout-section").style.display = "block";
    document.getElementById("add-money-section").style.display = "none";
    document.getElementById("transfer-money-section").style.display = "none";
    document.getElementById("pay-bill-section").style.display = "none";
    document.getElementById("get-bonus-section").style.display = "none";

})

document.getElementById("tranfer-button").addEventListener("click", function () {
    document.getElementById("transfer-money-section").style.display = "block";
    document.getElementById("cashout-section").style.display = "none";
    document.getElementById("add-money-section").style.display = "none";
    document.getElementById("pay-bill-section").style.display = "none";
    document.getElementById("get-bonus-section").style.display = "none";

})

document.getElementById("pay-bill-button").addEventListener("click", function () {

    document.getElementById("pay-bill-section").style.display = "block"
    document.getElementById("cashout-section").style.display = "none";
    document.getElementById("add-money-section").style.display = "none";
    document.getElementById("transfer-money-section").style.display = "none";
    document.getElementById("get-bonus-section").style.display = "none";

})


document.getElementById("get-bonus-button").addEventListener("click", function () {
    document.getElementById("get-bonus-section").style.display = "block";
    document.getElementById("pay-bill-section").style.display = "none"
    document.getElementById("cashout-section").style.display = "none";
    document.getElementById("add-money-section").style.display = "none";
    document.getElementById("transfer-money-section").style.display = "none";

})





// Log out button

document.getElementById("logout-button").addEventListener("click", function () {

    window.location.href = "./index.html"

})