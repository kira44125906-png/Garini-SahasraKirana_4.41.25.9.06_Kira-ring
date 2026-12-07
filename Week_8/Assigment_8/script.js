document.addEventListener("DOMContentLoaded", function() {

    const journalForm = document.getElementById("journalForm");

    const dateInput = document.getElementById("date");
    const refNumberInput = document.getElementById("refNumber");
    const descriptionInput = document.getElementById("description");
    const accountInput = document.getElementById("account");

    const debitInput = document.getElementById("debitAmount");
    const creditInput = document.getElementById("creditAmount");

    const addRowBtn = document.getElementById("addrowBtn");
    const saveJournalBtn = document.getElementById("savejournalBtn");

    const transactionTable = document.getElementById("transactionTable");
    const tableBody = transactionTable.querySelector("tbody");

    console.log("JavaScript is connected!");

});

function showError(input, message) {
    const errorElement = document.getElementById(input.id + "Error");

    errorElement.textContent = message;
    input.classList.add("input-error");
}

function clearError(input) {
    const errorElement = document.getElementById(input.id + "Error");

    errorElement.textContent = "";
    input.classList.remove("input-error");
}

fetch("account_data.json")
    .then(function(response) {
        return response.json();
    })
    .then(function(accounts) {

        accounts.forEach(function(account) {

            const option = document.createElement("option");

            option.value = account.code;
            option.textContent = account.name;

            accountInput.appendChild(option);

        });

    })
    .catch(function(error) {
        console.log("Error loading account data:", error);
    });

function validateForm() {

    let isValid = true;

    if (dateInput.value === "") {
        showError(dateInput, "Date is required");
        isValid = false;
    } else {
        clearError(dateInput);
    }

    if (refNumberInput.value.trim() === "") {
        showError(refNumberInput, "Reference number is required");
        isValid = false;
    } else {
        clearError(refNumberInput);
    }

    if (descriptionInput.value.trim() === "") {
        showError(descriptionInput, "Description is required");
        isValid = false;
    } else {
        clearError(descriptionInput);
    }

    if (accountInput.value === "") {
        showError(accountInput, "Please select an account");
        isValid = false;
    } else {
        clearError(accountInput);
    }

    return isValid;
}

function validateDebitCredit() {

    let debit = debitInput.value;
    let credit = creditInput.value;

    let isValid = true;

    if (debit === "" && credit === "") {
        showError(debitInput, "Debit or Credit must be filled");
        isValid = false;
    } else if (debit !== "" && credit !== "") {
        showError(debitInput, "Only Debit or Credit can be filled");
        isValid = false;
    } else {
        clearError(debitInput);
    }

    if (debit !== "" && Number(debit) <= 0) {
        showError(debitInput, "Debit must be greater than zero");
        isValid = false;
    }

    if (credit !== "" && Number(credit) <= 0) {
        showError(creditInput, "Credit must be greater than zero");
        isValid = false;
    } else if (credit === "") {
        clearError(creditInput);
    }

    return isValid;
}

function validateDate() {

    let selectedDate = dateInput.value;

    let today = new Date();
    let currentDate = today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    if (selectedDate === "") {
        return false;
    }

    if (selectedDate > currentDate) {
        showError(dateInput, "Date cannot be in the future");
        return false;
    } else {
        clearError(dateInput);
        return true;
    }
}

function addTransactionRow() {

    let isFormValid = validateForm();
    let isDebitCreditValid = validateDebitCredit();
    let isDateValid = validateDate();

    if (!isFormValid || !isDebitCreditValid || !isDateValid) {
        return;
    }

    const newRow = document.createElement("tr");

    const date = dateInput.value;
    const refNumber = refNumberInput.value;
    const description = descriptionInput.value;
    const account = accountInput.options[accountInput.selectedIndex].text;
    const debit = debitInput.value;
    const credit = creditInput.value;

    newRow.innerHTML = `
        <td>${date}</td>
        <td>${refNumber}</td>
        <td>${description}</td>
        <td>${account}</td>
        <td>${debit}</td>
        <td>${credit}</td>
        <td><button type="button" class="deleteBtn">Delete</button></td>
    `;

    tableBody.appendChild(newRow);

    journalForm.reset();

}

tableBody.addEventListener("click", function(event) {

    if (event.target.classList.contains("deleteBtn")) {

        event.target.parentElement.parentElement.remove();

    }

});

function saveJournal() {

    let isFormValid = validateForm();
    let isDebitCreditValid = validateDebitCredit();
    let isDateValid = validateDate();

    if (isFormValid && isDebitCreditValid && isDateValid) {

        alert("Journal successfully saved!");

    }

}

saveJournalBtn.addEventListener("click", saveJournal);
