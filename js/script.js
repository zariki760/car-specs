// Глобальная переменная для хранения всех автомобилей
let allCars = [];

// Загрузка данных из JSON-файла при загрузке страницы
fetch('data/cars.json')
  .then(response => response.json())
  .then(data => {
    allCars = data;
  })
  .catch(err => {
    console.error('Ошибка загрузки данных:', err);
    document.getElementById('specsContainer').innerHTML = 
      '<div class="alert alert-danger">Не удалось загрузить базу автомобилей. Проверьте подключение к интернету и файл cars.json.</div>';
  });

// Кэшируем часто используемые элементы страницы
const brandSelect = document.getElementById('brandSelect');
const modelSelect = document.getElementById('modelSelect');
const showBtn = document.getElementById('showBtn');
const container = document.getElementById('specsContainer');

// При изменении выбранной марки обновляем список моделей
brandSelect.addEventListener('change', () => {
  const selectedBrand = brandSelect.value;
  
  // Очищаем выпадающий список моделей
  modelSelect.innerHTML = '';
  
  if (!selectedBrand) {
    // Если выбрано "Все марки", делаем список моделей неактивным
    modelSelect.disabled = true;
    modelSelect.innerHTML = '<option value="">Сначала выберите марку</option>';
    return;
  }
  
  // Получаем уникальные названия моделей выбранной марки
  const models = [...new Set(
    allCars
      .filter(car => car.brand === selectedBrand)
      .map(car => car.model)
  )].sort();
  
  // Наполняем список моделей
  modelSelect.innerHTML = '<option value="">Все модели</option>';
  models.forEach(model => {
    const option = document.createElement('option');
    option.value = model;
    option.textContent = model;
    modelSelect.appendChild(option);
  });
  
  modelSelect.disabled = false;
});

// Функция, которая создаёт HTML-код карточки одного автомобиля
function renderCarCard(car) {
  // Если есть ссылка на изображение, используем её, иначе — placeholder
  const imageHtml = car.image_url
    ? `<img src="${car.image_url}" class="card-img-top" alt="${car.brand} ${car.model}">`
    : `<div class="card-img-top bg-secondary text-white d-flex align-items-center justify-content-center" style="height: 200px;">Нет фото</div>`;

  // Формируем таблицу с характеристиками
  const specsHtml = `
    <table class="table table-bordered table-sm spec-table mb-0">
      <tr><th>Год выпуска</th><td>${car.year}</td></tr>
      <tr><th>Поколение</th><td>${car.generation || '—'}</td></tr>
      <tr><th>Двигатель</th><td>${car.engine}</td></tr>
      <tr><th>Мощность</th><td>${car.power_hp} л.с.</td></tr>
      <tr><th>Крутящий момент</th><td>${car.torque_nm} Н·м</td></tr>
      <tr><th>Разгон 0–100 км/ч</th><td>${car.acceleration_0_100} с</td></tr>
      <tr><th>Макс. скорость</th><td>${car.top_speed_kmh} км/ч</td></tr>
      <tr><th>Топливо</th><td>${car.fuel_type}</td></tr>
      <tr><th>Коробка передач</th><td>${car.transmission}</td></tr>
      <tr><th>Привод</th><td>${car.drive}</td></tr>
      <tr><th>Длина × Ширина × Высота</th><td>${car.length_mm} × ${car.width_mm} × ${car.height_mm} мм</td></tr>
      <tr><th>Колёсная база</th><td>${car.wheelbase_mm} мм</td></tr>
      <tr><th>Снаряжённая масса</th><td>${car.curb_weight_kg} кг</td></tr>
      <tr><th>Расход топлива</th><td>${car.fuel_consumption_l_100km} л/100км</td></tr>
      <tr><th>Мест / дверей</th><td>${car.seats} / ${car.doors}</td></tr>
      <tr><th>Цена (≈ EUR)</th><td>${car.price_eur.toLocaleString()} €</td></tr>
    </table>
  `;

  return `
    <div class="col-md-6 col-lg-4">
      <div class="card car-card h-100 shadow-sm">
        ${imageHtml}
        <div class="card-body">
          <h5 class="card-title">${car.brand} ${car.model} (${car.year})</h5>
          ${specsHtml}
        </div>
      </div>
    </div>
  `;
}

// Обработчик клика по кнопке "Показать характеристики"
showBtn.addEventListener('click', () => {
  const brand = brandSelect.value;
  const model = modelSelect.value;
  
  // Фильтруем автомобили по выбранным параметрам
  let filtered = allCars;
  
  if (brand) {
    filtered = filtered.filter(car => car.brand === brand);
  }
  if (model) {
    filtered = filtered.filter(car => car.model === model);
  }
  
  // Очищаем контейнер
  container.innerHTML = '';
  
  if (filtered.length === 0) {
    container.innerHTML = '<div class="alert alert-warning">Автомобили с такими параметрами не найдены.</div>';
    return;
  }
  
  // Создаём сетку из карточек
  const row = document.createElement('div');
  row.className = 'row';
  
  filtered.forEach(car => {
    row.innerHTML += renderCarCard(car);
  });
  
  container.appendChild(row);
});