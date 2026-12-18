const products = [
  { kind: 'phone', category: 'iPhone', title: 'iPhone', description: 'Зв’язок, фото, робота й улюблені застосунки завжди поруч.', tint: '#dbe5fa', art: 'mini-phone' },
  { kind: 'mac', category: 'Mac', title: 'MacBook', description: 'Портативний робочий простір для навчання, творчості й справ.', tint: '#e7dfed', art: 'mini-mac' },
  { kind: 'tablet', category: 'iPad', title: 'iPad', description: 'Зручний формат для читання, нотаток, малювання та відео.', tint: '#f3e1d2', art: 'mini-ipad' },
  { kind: 'watch', category: 'Watch', title: 'Apple Watch', description: 'Сповіщення, активність і корисна інформація на зап’ясті.', tint: '#e0e6f2', art: 'mini-watch' },
  { kind: 'audio', category: 'Аудіо', title: 'AirPods', description: 'Бездротове прослуховування й швидке перемикання між справами.', tint: '#e6e5e1', art: 'mini-audio' },
  { kind: 'mac', category: 'Mac', title: 'Настільний Mac', description: 'Компактні та потужні рішення для домашнього й робочого столу.', tint: '#dcebe7', art: 'mini-mac' }
];
const grid = document.querySelector('#product-grid');
const filters = [...document.querySelectorAll('.filter')];
const dialog = document.querySelector('#product-dialog');
function renderProducts(filter = 'all') {
  grid.innerHTML = products.filter(item => filter === 'all' || item.kind === filter).map((item, index) => `
    <article class="product-card" tabindex="0" role="button" data-index="${products.indexOf(item)}" aria-label="Дізнатися про ${item.title}">
      <div class="product-card-top"><span class="product-type">${item.category.toUpperCase()}</span><span class="product-arrow">↗</span></div>
      <h3>${item.title}</h3><p>${item.description}</p>
      <div class="product-visual" style="--tint:${item.tint}">${item.art === 'mini-audio' ? '<div class="mini-audio"><i></i><i></i></div>' : `<div class="mini-device ${item.art}"></div>`}</div>
      <span class="card-details">Детальніше <span aria-hidden="true">→</span></span>
    </article>`).join('');
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => showProduct(products[Number(card.dataset.index)]));
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showProduct(products[Number(card.dataset.index)]); } });
  });
}
function showProduct(item) {
  dialog.querySelector('.dialog-category').textContent = item.category;
  dialog.querySelector('.dialog-title').textContent = item.title;
  dialog.querySelector('.dialog-description').textContent = item.description + ' Пристрій можна використовувати окремо або разом з іншими продуктами Apple.';
  dialog.querySelector('.dialog-art').style.background = `linear-gradient(135deg, ${item.tint}, #f5f5f7)`;
  dialog.showModal();
}
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => { item.classList.toggle('is-active', item === button); item.setAttribute('aria-pressed', item === button ? 'true' : 'false'); });
  renderProducts(button.dataset.filter);
}));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.querySelector('.dialog-done').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = mainNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
});
mainNav.addEventListener('click', event => { if (event.target.closest('a')) { mainNav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false'); } });
renderProducts();
