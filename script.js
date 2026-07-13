let transactions = [];

let totalIncome = 0;
let totalExpense = 0;

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");

const form = document.getElementById("expenseForm");
const transactionList = document.getElementById("transactionList");

// ---------------- PIE CHART ----------------

const ctx = document.getElementById("pieChart");

const pieChart = new Chart(ctx, {
    type: "pie",
    data: {
        labels: [
            "Food",
            "Shopping",
            "Transport",
            "Bills",
            "Salary",
            "Others"
        ],
        datasets: [{
            label: "Expense",
            // Starting values
            data: [10, 20, 15, 25, 20, 10]
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

// ---------------- FORM ----------------

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value.trim();
    const date = document.getElementById("date").value;

    const transaction = {
        title,
        amount,
        type,
        category,
        date
    };

    transactions.push(transaction);

    if (type === "income") {
        totalIncome += amount;
    } else {
        totalExpense += amount;
    }

    updateSummary();
    showTransactions();
    updatePieChart();

    form.reset();

});

// ---------------- SUMMARY ----------------

function updateSummary() {

    incomeEl.innerHTML = "₹" + totalIncome.toFixed(2);
    expenseEl.innerHTML = "₹" + totalExpense.toFixed(2);
    balanceEl.innerHTML =
        "₹" + (totalIncome - totalExpense).toFixed(2);

}

// ---------------- TABLE ----------------

function showTransactions() {

    transactionList.innerHTML = "";

    transactions.forEach((t, index) => {

        transactionList.innerHTML += `
        <tr>
            <td>${t.title}</td>
            <td>${t.category}</td>
            <td>${t.type}</td>
            <td>₹${t.amount}</td>
            <td>${t.date}</td>
            <td>
                <button onclick="deleteTransaction(${index})">
                    ❌
                </button>
            </td>
        </tr>
        `;

    });

}

// ---------------- DELETE ----------------

function deleteTransaction(index) {

    const t = transactions[index];

    if (t.type === "income") {
        totalIncome -= t.amount;
    } else {
        totalExpense -= t.amount;
    }

    transactions.splice(index, 1);

    updateSummary();
    showTransactions();
    updatePieChart();

}

// ---------------- PIE UPDATE ----------------

function updatePieChart() {

    // Show default graph if no transaction
    if (transactions.length === 0) {

        pieChart.update();
        return;
    }

    let food = 0;
    let shopping = 0;
    let transport = 0;
    let bills = 0;
    let salary = 0;
    let others = 0;

    transactions.forEach(t => {

        switch (t.category) {

            case "Food":
                food += t.amount;
                break;

            case "Shopping":
                shopping += t.amount;
                break;

            case "Transport":
                transport += t.amount;
                break;

            case "Bills":
                bills += t.amount;
                break;

            case "Salary":
                salary += t.amount;
                break;

            case "Others":
                others += t.amount;
                break;
        }

    });

    pieChart.data.datasets[0].data = [
        food,
        shopping,
        transport,
        bills,
        salary,
        others
    ];

    pieChart.update();

}

// Show default chart on page load
updatePieChart();