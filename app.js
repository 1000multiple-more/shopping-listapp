// Created: 2026-06-15 14:00

const STORAGE_KEY = "shoppingListItems";

const addForm = document.getElementById("addForm");
const itemInput = document.getElementById("itemInput");
const itemList = document.getElementById("itemList");
const summary = document.getElementById("summary");
const clearCheckedBtn = document.getElementById("clearCheckedBtn");

let items = loadItems();

function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function render() {
  itemList.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-message";
    empty.textContent = "쇼핑 목록이 비어 있습니다.";
    itemList.appendChild(empty);
  } else {
    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "item" + (item.checked ? " checked" : "");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = item.checked;
      checkbox.addEventListener("change", () => toggleItem(item.id));

      const name = document.createElement("span");
      name.className = "item-name";
      name.textContent = item.name;

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "✕";
      deleteBtn.setAttribute("aria-label", "삭제");
      deleteBtn.addEventListener("click", () => deleteItem(item.id));

      li.append(checkbox, name, deleteBtn);
      itemList.appendChild(li);
    });
  }

  const checkedCount = items.filter((item) => item.checked).length;
  summary.textContent = `전체 ${items.length}개 · 완료 ${checkedCount}개`;
}

function addItem(name) {
  items.push({ id: Date.now(), name, checked: false });
  saveItems();
  render();
}

function toggleItem(id) {
  const item = items.find((item) => item.id === id);
  if (item) {
    item.checked = !item.checked;
    saveItems();
    render();
  }
}

function deleteItem(id) {
  items = items.filter((item) => item.id !== id);
  saveItems();
  render();
}

function clearChecked() {
  items = items.filter((item) => !item.checked);
  saveItems();
  render();
}

addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = itemInput.value.trim();
  if (!name) return;
  addItem(name);
  itemInput.value = "";
  itemInput.focus();
});

clearCheckedBtn.addEventListener("click", clearChecked);

render();
