const practices = [
  { n: "01", kind: "HTML", filter: "html", title: "HTML: каркас сторінки", desc: "Структура документа, теги та логіка розмітки." },
  { n: "02", kind: "CSS", filter: "html", title: "CSS: стиль і правила", desc: "Селектори, каскад і перші візуальні рішення." },
  { n: "03", kind: "CSS", filter: "html", title: "Блокова модель", desc: "Розміри, внутрішні й зовнішні відступи." },
  { n: "04", kind: "CSS", filter: "html", title: "Позиціювання елементів", desc: "Керування шарами та розташуванням в інтерфейсі." },
  { n: "05", kind: "HTML", filter: "html", title: "Семантична розмітка", desc: "Змістові елементи для доступної структури." },
  { n: "06", kind: "HTML", filter: "html", title: "Форми та взаємодія", desc: "Поля, вибір і передавання даних користувача." },
  { n: "07", kind: "CSS", filter: "html", title: "Анімація та ефекти", desc: "Переходи й рух, що пояснюють стан інтерфейсу." },
  { n: "08", kind: "CSS", filter: "html", title: "Адаптивний дизайн", desc: "Гнучке компонування для різних екранів." },
  { n: "09", kind: "JS", filter: "js", title: "Числа та рядки", desc: "Змінні, типи даних і текстові операції." },
  { n: "10", kind: "JS", filter: "js", title: "Умови й перетворення", desc: "Логіка, перевірки та керування потоком." },
  { n: "11", kind: "JS", filter: "js", title: "Цикли та алгоритми", desc: "Повторювані дії й крок за кроком до результату." },
  { n: "12", kind: "JS", filter: "js", title: "Функції та аргументи", desc: "Перевикористовувана логіка з чіткими межами." },
  { n: "13", kind: "JS", filter: "js", title: "Об’єкти й дані", desc: "Моделювання сутностей через властивості." },
  { n: "14", kind: "JS", filter: "js", title: "Методи об’єктів", desc: "Поведінка, this та доступ до властивостей." },
  { n: "15", kind: "JS", filter: "js", title: "Масиви та методи", desc: "Колекції даних і базові операції." },
  { n: "16", kind: "JS", filter: "js", title: "Перебирання масивів", desc: "map, filter та інші функціональні методи." },
  { n: "17", kind: "JS", filter: "js", title: "Сортування й агрегація", desc: "Порядок, порівняння та підсумки з даних." },
  { n: "18", kind: "JS", filter: "js", title: "Сучасний JavaScript", desc: "Spread, destructuring, Map і Set." },
];

const grid = document.querySelector("#practice-grid");
const tabs = [...document.querySelectorAll(".route-tab")];

function renderPractices(filter = "all") {
  const shown = practices.filter((item) => filter === "all" || item.filter === filter);
  grid.innerHTML = shown.map((item) => `
    <article class="practice-card">
      <div class="card-top"><span class="card-id">ПР / ${item.n}</span><span class="card-kind">${item.kind}</span></div>
      <h3>${item.title}</h3><p>${item.desc}</p><span class="card-arrow" aria-hidden="true">↗</span>
    </article>`).join("");
}

tabs.forEach((tab) => tab.addEventListener("click", () => {
  tabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
  });
  renderPractices(tab.dataset.filter);
}));
renderPractices();

const textInput = document.querySelector("#text-input");
const vowelPattern = /[аеєиіїоуюяaeiouy]/giu;
function updateTextStats() {
  const value = textInput.value;
  const trimmed = value.trim();
  document.querySelector("#char-count").textContent = [...value].length;
  document.querySelector("#word-count").textContent = trimmed ? trimmed.split(/\s+/u).length : 0;
  document.querySelector("#vowel-count").textContent = (value.match(vowelPattern) || []).length;
}
textInput.addEventListener("input", updateTextStats);
updateTextStats();

const catalogItems = [
  { n: "01", title: "Семантична розмітка", kind: "HTML", group: "css" },
  { n: "02", title: "Адаптивна сітка", kind: "CSS", group: "css" },
  { n: "03", title: "Обробка масиву", kind: "filter()", group: "js" },
  { n: "04", title: "Сортування даних", kind: "sort()", group: "js" },
];
let catalogKind = "all";
let ascending = true;
function renderCatalog() {
  const list = catalogItems.filter((item) => catalogKind === "all" || item.group === catalogKind);
  if (!ascending) list.reverse();
  document.querySelector("#catalog-list").innerHTML = list.map((item) => `
    <div class="catalog-row"><span class="row-index">${item.n}</span><b>${item.title}</b><em>${item.kind}</em></div>`).join("");
  document.querySelector("#catalog-total").textContent = list.length;
}
document.querySelectorAll(".catalog-filter").forEach((button) => button.addEventListener("click", () => {
  catalogKind = button.dataset.kind;
  document.querySelectorAll(".catalog-filter").forEach((item) => item.classList.toggle("is-selected", item === button));
  renderCatalog();
}));
document.querySelector("#sort-button").addEventListener("click", (event) => {
  ascending = !ascending;
  event.currentTarget.textContent = ascending ? "↕" : "↕";
  event.currentTarget.setAttribute("aria-label", ascending ? "Порядок від першого до останнього" : "Порядок від останнього до першого");
  renderCatalog();
});
renderCatalog();

document.querySelector("#idea-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#idea-name").value.trim();
  const result = document.querySelector("#form-result");
  if (!name) {
    result.textContent = "Введіть ім’я, щоб продовжити.";
    document.querySelector("#idea-name").focus();
    return;
  }
  const topic = document.querySelector("#idea-topic").value;
  result.textContent = `${name}, ваш напрям: ${topic.toLowerCase()}. Ідею збережено локально.`;
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}));
