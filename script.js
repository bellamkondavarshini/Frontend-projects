let transactions = JSON.parse(localStorage.getItem('budget') || '[]');
let currentType = 'income';

const catIcons = {
  Food:'🍔', Transport:'🚗', Shopping:'🛍️',
  Bills:'💡', Health:'🏥', Salary:'💼', Other:'📦'
};

function save() { localStorage.setItem('budget', JSON.stringify(transactions)); }

function updateSummary() {
  const income  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  document.getElementById('balance').textContent     = `$${balance.toFixed(2)}`;
  document.getElementById('totalIncome').textContent  = `$${income.toFixed(2)}`;
  document.getElementById('totalExpense').textContent = `$${expense.toFixed(2)}`;
  document.getElementById('balance').style.color = balance >= 0 ? '#3fb950' : '#f05f6e';
}

function render() {
  const list = document.getElementById('list');
  if (transactions.length === 0) {
    list.innerHTML = '<p class="empty">No transactions yet.</p>';
  } else {
    list.innerHTML = transactions.slice().reverse().map((t, i) => `
      <div class="transaction ${t.type}">
        <span class="t-icon">${catIcons[t.cat] || '📦'}</span>
        <div class="t-info">
          <div class="t-desc">${t.desc}</div>
          <div class="t-cat">${t.cat}</div>
        </div>
        <span class="t-amt ${t.type}">${t.type === 'income' ? '+' : '-'}$${t.amount.toFixed(2)}</span>
        <button class="del-t" data-i="${transactions.length - 1 - i}">✕</button>
      </div>
    `).join('');
  }
  updateSummary();
}

document.querySelector('.type-row').addEventListener('click', e => {
  const btn = e.target.closest('.type-btn');
  if (!btn) return;
  currentType = btn.dataset.type;
  document.querySelectorAll('.type-btn').forEach(b => b.classList.toggle('active', b === btn));
});

document.getElementById('addBtn').addEventListener('click', () => {
  const desc   = document.getElementById('desc').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const cat    = document.getElementById('category').value;
  if (!desc || isNaN(amount) || amount <= 0) return;
  transactions.push({ id: Date.now(), desc, amount, cat, type: currentType });
  document.getElementById('desc').value = '';
  document.getElementById('amount').value = '';
  save(); render();
});

document.getElementById('list').addEventListener('click', e => {
  const btn = e.target.closest('.del-t');
  if (!btn) return;
  transactions.splice(+btn.dataset.i, 1);
  save(); render();
});

document.getElementById('clearAllBtn').addEventListener('click', () => {
  if (confirm('Clear all transactions?')) { transactions = []; save(); render(); }
});

render();
