let budget = 0;
let expenses = [];
let streak = 0;

function setBudget() {
  budget = document.getElementById("budgetInput").value;
  updateDashboard();
}

function addExpense() {
  let amount = Number(document.getElementById("amountInput").value);
  expenses.push(amount);

  // Streak logic
  if (amount <= budget / 30) {
    streak++;
  } else {
    streak = 0;
  }

  updateDashboard();
}

function updateDashboard() {
  let total = expenses.reduce((a, b) => a + b, 0);
  document.getElementById("totalSpent").innerText = total;
  document.getElementById("remaining").innerText = budget - total;
  document.getElementById("streak").innerText = streak;
}