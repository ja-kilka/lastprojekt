const MENU_ITEMS = [
  { id: "maguro", name: "Maguro", sub: "Thunfisch Nigiri", jp: "本鮪の握り", price: 12.80, image: "images/maguro.png" },
  { id: "chu-toro", name: "Chu Toro", sub: "Leicht fettiger Thunfisch Nigiri", jp: "中トロの握り", price: 14.80, image: "images/chu-toro.png" },
  { id: "toro", name: "Toro", sub: "Fettiger Thunfisch Nigiri", jp: "トロの握り", price: 17.80, image: "images/toro.png" },
  { id: "aburi-toro", name: "Aburi Toro", sub: "Flambierter Fettiger Thunfisch Nigiri", jp: "炙りトロの握り", price: 18.80, image: "images/aburi-toro.png" },
  { id: "sake", name: "Sake", sub: "Lachs Nigiri", jp: "鮭の握り", price: 9.80, image: "images/sake.png" },
  { id: "toro-salmon", name: "Toro Salmon", sub: "Fettiger Lachs Nigiri", jp: "トロサーモンの握り", price: 10.80, image: "images/toro-salmon.png" },
  { id: "aburi-sake", name: "Aburi Sake", sub: "Flambierter Lachs Nigiri", jp: "炙り鮭の握り", price: 10.80, image: "images/aburi-sake.png" },
  { id: "aburi-toro-salmon", name: "Aburi Toro Salmon", sub: "Flambierter fettiger Lachs Nigiri", jp: "炙りトロサーモンの握り", price: 11.80, image: "images/aburi-toro-salmon.png" },
  { id: "sake-ikura-gunkan", name: "Sake Ikura Gunkan", sub: "Lachs & Ikura Gunkan", jp: "鮭いくら軍艦", price: 13.80, image: "images/sake-ikura-gunkan.png" },
  { id: "unagi", name: "Unagi", sub: "Gegrillter Aal Nigiri", jp: "うなぎの握り", price: 11.80, image: "images/unagi.png" },
  { id: "hamachi", name: "Hamachi", sub: "Jpn. Gelbschwanzmakrele Nigiri", jp: "日本産ハマチの握り", price: 10.80, image: "images/hamachi.png" },
  { id: "uni-gunkan", name: "Uni Gunkan", sub: "Seeigel Gunkan", jp: "うに軍艦", price: 17.80, image: "images/uni-gunkan.png" },
  { id: "aburi-hotate", name: "Aburi Hotate", sub: "Flambierte Jakobsmuschel Nigiri", jp: "北海道産炙り帆立の握り", price: 10.80, image: "images/aburi-hotate.png" },
  { id: "ebi", name: "Ebi", sub: "Gekochte Garnelen Nigiri", jp: "海老の握り", price: 7.80, image: "images/ebi.png" },
  { id: "oo-ebi", name: "Oo Ebi", sub: "Blanchierte Wildfang Riesengarnele Nigiri", jp: "大海老の握り", price: 12.80, image: "images/oo-ebi.png" },
  { id: "shime-saba", name: "Shime Saba", sub: "Eingelegte Makrele Nigiri", jp: "しめ鯖の握り", price: 8.80, image: "images/shime-saba.png" },
  { id: "tamago", name: "Tamago", sub: "Omelette Nigiri", jp: "玉子の握り", price: 5.80, image: "images/tamago.png" },
  { id: "saba-bou-sushi", name: "Saba Bou Sushi", sub: "Gepresste Makrele Sushi", jp: "鯖の棒寿司", price: 21.80, image: "images/saba-bou-sushi.png" }
];

const BASKET_KEY = "sushi_basket_v1";

function getBasket() {
  try {
    return JSON.parse(localStorage.getItem(BASKET_KEY)) || [];
  } catch {
    return [];
  }
}

function saveBasket(items) {
  localStorage.setItem(BASKET_KEY, JSON.stringify(items));
  updateBasketCounter();
}

function updateBasketCounter() {
  const countEl = document.getElementById("basket-count");
  if (!countEl) return;
  countEl.textContent = getBasket().length;
}

function formatPrice(value) {
  return value.toFixed(2).replace(".", ",") + "€";
}

function renderMenu() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  grid.innerHTML = "";
  MENU_ITEMS.forEach((item) => {
    const card = document.createElement("div");
    card.className = "dish-card";
    card.innerHTML = `
      <div>
        <div class="photo-slot">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="dish-body">
          <div class="dish-title">${item.name}</div>
          <div class="dish-sub">${item.sub}</div>
          <div class="dish-jp">${item.jp}</div>
          <div class="dish-price">2 St. ${formatPrice(item.price)}</div>
          <button class="add-btn" type="button" data-id="${item.id}">В корзину</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const item = MENU_ITEMS.find((x) => x.id === id);
      if (!item) return;
      const basket = getBasket();
      basket.push({ id: item.id, name: item.name, price: item.price });
      saveBasket(basket);
      showStatus(`Добавлено в корзину: ${item.name} (${formatPrice(item.price)})`);
    });
  });
}

function renderBasket() {
  const tbody = document.getElementById("basket-body");
  const totalCell = document.getElementById("basket-total");
  if (!tbody || !totalCell) return;

  const basket = getBasket();
  tbody.innerHTML = "";

  const rowsCount = Math.max(6, basket.length);
  let total = 0;

  for (let i = 0; i < rowsCount; i++) {
    const item = basket[i];
    const tr = document.createElement("tr");
    if (item) {
      total += item.price;
      tr.innerHTML = `
        <td>
          ${item.name}
          <button class="remove-btn" type="button" data-index="${i}">Удалить</button>
        </td>
        <td>${formatPrice(item.price)}</td>
      `;
    } else {
      tr.innerHTML = `<td>&nbsp;</td><td>&nbsp;</td>`;
    }
    tbody.appendChild(tr);
  }

  totalCell.textContent = formatPrice(total);

  tbody.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-index"));
      const current = getBasket();
      current.splice(idx, 1);
      saveBasket(current);
      renderBasket();
    });
  });
}

function initCheckout() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  const cardInput = document.getElementById("card-number");
  const dateInput = document.getElementById("card-date");

  if (cardInput) {
    cardInput.addEventListener("input", () => {
      const digits = cardInput.value.replace(/\D/g, "").slice(0, 16);
      cardInput.value = digits.replace(/(.{4})/g, "$1-").replace(/-$/, "");
    });
  }

  if (dateInput) {
    dateInput.addEventListener("input", () => {
      const digits = dateInput.value.replace(/\D/g, "").slice(0, 4);
      dateInput.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    saveBasket([]);
    renderBasket();
    showStatus("Заказ оформлен! Корзина очищена.");
  });
}

function showStatus(message) {
  const box = document.getElementById("status-message");
  if (!box) return;
  box.textContent = message;
  box.style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
  updateBasketCounter();
  renderMenu();
  renderBasket();
  initCheckout();
});