const API_BASE = '/api';
const itemForm = document.getElementById('item-form');
const itemTitle = document.getElementById('item-title');
const itemCategory = document.getElementById('item-category');
const itemList = document.getElementById('item-list');
const statusBadge = document.getElementById('status-badge');

async function checkHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    const data = await res.json();
    statusBadge.textContent = `${data.status} · ${data.database}`;
  } catch {
    statusBadge.textContent = 'API Offline';
    statusBadge.style.background = '#fee2e2';
    statusBadge.style.color = '#991b1b';
  }
}

async function fetchItems() {
  const res = await fetch(`${API_BASE}/items`);
  const items = await res.json();
  renderItems(items);
}

function renderItems(items) {
  itemList.innerHTML = '';
  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = `item-card ${item.completed ? 'completed' : ''}`;
    li.innerHTML = `
      <div>
        <span class="title">${item.title}</span>
        <span class="tag">${item.category}</span>
      </div>
      <div class="actions">
        <button onclick="toggleItem('${item._id}')">${item.completed ? 'Undo' : 'Done'}</button>
        <button class="delete" onclick="deleteItem('${item._id}')">Delete</button>
      </div>
    `;
    itemList.appendChild(li);
  });
}

itemForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = itemTitle.value.trim();
  if (!title) return;

  await fetch(`${API_BASE}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, category: itemCategory.value }),
  });

  itemTitle.value = '';
  fetchItems();
});

async function toggleItem(id) {
  await fetch(`${API_BASE}/items/${id}`, { method: 'PATCH' });
  fetchItems();
}

async function deleteItem(id) {
  await fetch(`${API_BASE}/items/${id}`, { method: 'DELETE' });
  fetchItems();
}

checkHealth();
fetchItems();
