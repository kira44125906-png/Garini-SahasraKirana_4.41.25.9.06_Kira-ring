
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

    function addTransactionRow() {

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

    addRowBtn.addEventListener("click", addTransactionRow);

    function validateDebitCredit() {

        const debit = debitInput.value;
        const credit = creditInput.value;

        if (debit === "" && credit === "") {
            alert("Please fill in Debit or Credit!");
            return false;
        }

        if (debit !== "" && credit !== "") {
            alert("Please fill in only Debit or Credit!");
            return false;
        }

        return true;
    }

    function addTransactionRow() {

    if (!validateDebitCredit()) {
        return;
    }

    const newRow = document.createElement("tr");

    tableBody.addEventListener("click", function(event) {

        if (event.target.classList.contains("deleteBtn")) {

            event.target.parentElement.parentElement.remove();

        }

    });

    function saveJournal() {

        alert("Journal successfully saved! (Data is not persistent)");

        tableBody.innerHTML = "";

    }

    saveJournalBtn.addEventListener("click", saveJournal);



    console.log("JavaScript is connected!");

});
