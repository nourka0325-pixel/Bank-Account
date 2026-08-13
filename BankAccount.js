document.addEventListener('DOMContentLoaded', function() {
    

    let currentBalance = 4500.00;
    const balanceDisplay = document.querySelector('.balance-amount');
    const amountInput = document.getElementById('amount-input');
    const depositBtn = document.querySelector('.btn-deposite');  
    const withdrawBtn = document.querySelector('.btn-withdraw');  
    const feedbackCard = document.querySelector('.alaret.message'); 
    const feedbackText = document.querySelector('.alaret-text');

    function updateUI(message, isSuccess = true) {
        if (balanceDisplay) {
     
            balanceDisplay.innerHTML = `${currentBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span class="currency">DZ</span>`;
        }
        
        if (feedbackText && feedbackCard) {
            feedbackText.textContent = message;
            
            if (isSuccess) {
                feedbackCard.style.backgroundColor = "#ecfdf5";
                feedbackCard.style.borderColor = "#a7f3d0";
                feedbackCard.style.color = "#065f46";
            } else {
                feedbackCard.style.backgroundColor = "#fef2f2";
                feedbackCard.style.borderColor = "#fca5a5";
                feedbackCard.style.color = "#991b1b";
            }
        }
        
        if (amountInput) {
            amountInput.value = "";
        }
    }

    
    if (depositBtn) {
        depositBtn.addEventListener('click', function() {
            const amount = parseFloat(amountInput.value);
            if (isNaN(amount) || amount <= 0) {
                updateUI("يرجى إدخال مبلغ صحيح لإيداعه!", false);
                return;
            }
            currentBalance += amount;
            updateUI("تمت عملية الايداع بنجاح !");
        });
    }
    if (withdrawBtn) {
        withdrawBtn.addEventListener('click', function() {
            const amount = parseFloat(amountInput.value);
            if (isNaN(amount) || amount <= 0) {
                updateUI("يرجى إدخال مبلغ صحيح لسحبه!", false);
                return;
            }
            if (amount > currentBalance) {
                updateUI("عذراً، الرصيد الحالي غير كافٍ لإتمام السحب!", false);
                return;
            }
            currentBalance -= amount;
            updateUI("تمت عملية السحب بنجاح !");
        });
    }
});
