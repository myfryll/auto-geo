(() => {
  const CATEGORY_NAMES = {
    all: 'Все категории',
    batteries: 'Аккумуляторы',
    oils: 'Масла и ГСМ',
    brakes: 'Тормозная система',
    tires: 'Шины и диски',
    filters: 'Фильтры и лампы',
  };

  const PRODUCTS = [
    {
      id: 'solite-115d31r',
      category: 'batteries',
      brand: 'Solite',
      title: 'Аккумулятор Solite Asia залитой прямой полярности 95Ah 115D31R',
      sku: '115D31R',
      specs: '95 Ач • Прямая полярность • 780 А',
      capacity: '95',
      polarity: 'Прямая',
      price: 12490,
      inStock: true,
      stockQty: 2,
      popularity: 10,
      image: './assets/prod-battery.jpg',
      description:
        'Аккумуляторы Solite (Южная Корея) отличаются высокой надёжностью при холодном пуске и устойчивостью к вибрациям. В конструкции применяются свинцово-кальциевые сплавы с легирующими добавками и сепараторы низкого сопротивления, что снижает расход воды и продлевает срок службы. На верхней крышке предусмотрен индикатор уровня заряда.',
      specRows: [
        ['Производитель', 'Solite (Южная Корея)'],
        ['Артикул', '115D31R'],
        ['Ёмкость', '95 Ач'],
        ['Пусковой ток (EN)', '780 А'],
        ['Полярность', 'Прямая (+ слева)'],
        ['Тип корпуса', 'Азиатский (Asia D31)'],
        ['Обслуживаемость', 'Необслуживаемый, залитый'],
      ],
    },
    {
      id: 'zver-efb-65',
      category: 'batteries',
      brand: 'Зверь',
      title: 'Аккумулятор Зверь EFB 65Ah',
      sku: 'ZV-65EFB',
      specs: '65 Ач • Обратная полярность • 640 А',
      capacity: '65',
      polarity: 'Обратная',
      price: 9850,
      inStock: true,
      stockQty: 4,
      popularity: 9,
      image: './assets/prod-battery.jpg',
      description:
        'Усиленный аккумулятор по технологии EFB для автомобилей с системой Start-Stop и повышенным энергопотреблением в городском режиме. Быстро восстанавливает заряд на коротких поездках и уверенно работает при низких температурах.',
      specRows: [
        ['Производитель', 'Зверь (Россия)'],
        ['Артикул', 'ZV-65EFB'],
        ['Технология', 'EFB (Enhanced Flooded Battery)'],
        ['Ёмкость', '65 Ач'],
        ['Пусковой ток (EN)', '640 А'],
        ['Полярность', 'Обратная (+ справа)'],
      ],
    },
    {
      id: 'varta-d59-60',
      category: 'batteries',
      brand: 'VARTA',
      title: 'Аккумулятор VARTA Blue Dynamic D59 60Ah',
      sku: '560409054',
      specs: '60 Ач • Обратная полярность • 540 А',
      capacity: '60',
      polarity: 'Обратная',
      price: 11200,
      inStock: true,
      stockQty: 5,
      popularity: 12,
      image: './assets/prod-battery.jpg',
      description:
        'Линейка VARTA Blue Dynamic с фирменной решёткой PowerFrame обеспечивает стабильный пусковой ток и долговечность для большинства европейских и российских легковых автомобилей со стандартным оснащением.',
      specRows: [
        ['Производитель', 'VARTA'],
        ['Артикул', '560409054'],
        ['Серия', 'Blue Dynamic D59'],
        ['Ёмкость', '60 Ач'],
        ['Пусковой ток (EN)', '540 А'],
        ['Полярность', 'Обратная (+ справа)'],
      ],
    },
    {
      id: 'bosch-s4-60',
      category: 'batteries',
      brand: 'Bosch',
      title: 'Аккумулятор Bosch S4 005 60Ah',
      sku: '0092S40050',
      specs: '60 Ач • Обратная полярность • 540 А',
      capacity: '60',
      polarity: 'Обратная',
      price: 10900,
      inStock: true,
      stockQty: 3,
      popularity: 8,
      image: './assets/prod-battery.jpg',
      description:
        'Универсальный необслуживаемый аккумулятор Bosch серии S4 Silver. Подходит для бензиновых и дизельных двигателей легковых авто, устойчив к саморазряду и перепадам температур.',
      specRows: [
        ['Производитель', 'Bosch'],
        ['Артикул', '0092S40050'],
        ['Ёмкость', '60 Ач'],
        ['Пусковой ток (EN)', '540 А'],
        ['Полярность', 'Обратная (+ справа)'],
      ],
    },
    {
      id: 'mutlu-sfb-75',
      category: 'batteries',
      brand: 'Mutlu',
      title: 'Аккумулятор Mutlu SFB 75Ah',
      sku: 'L3.75.072.A',
      specs: '75 Ач • Обратная полярность • 720 А',
      capacity: '75',
      polarity: 'Обратная',
      price: 10450,
      inStock: false,
      stockQty: 0,
      popularity: 7,
      image: './assets/prod-battery.jpg',
      description:
        'Турецкий аккумулятор Mutlu линейки SFB Series 3 с высоким пусковым током 720 А. Доступен под заказ на следующий день с бесплатным самовывозом на ул. Красных Зорь, 21.',
      specRows: [
        ['Производитель', 'Mutlu (Турция)'],
        ['Артикул', 'L3.75.072.A'],
        ['Ёмкость', '75 Ач'],
        ['Пусковой ток (EN)', '720 А'],
        ['Полярность', 'Обратная (+ справа)'],
      ],
    },
    {
      id: 'solite-cmf-60',
      category: 'batteries',
      brand: 'Solite',
      title: 'Аккумулятор Solite CMF 60Ah',
      sku: 'CMF60L',
      specs: '60 Ач • Прямая полярность • 550 А',
      capacity: '60',
      polarity: 'Прямая',
      price: 7890,
      inStock: true,
      stockQty: 6,
      popularity: 6,
      image: './assets/prod-battery.jpg',
      description:
        'Практичный необслуживаемый аккумулятор Solite для корейских, японских и отечественных автомобилей с прямой полярностью. Оптимальное соотношение цены и ресурса.',
      specRows: [
        ['Производитель', 'Solite (Южная Корея)'],
        ['Артикул', 'CMF60L'],
        ['Ёмкость', '60 Ач'],
        ['Пусковой ток (EN)', '550 А'],
        ['Полярность', 'Прямая (+ слева)'],
      ],
    },
    {
      id: 'mobil1-esp-5w30',
      category: 'oils',
      brand: 'Mobil 1',
      title: 'Моторное масло Mobil 1 ESP 5W-30 4л',
      sku: '154285',
      specs: 'Синтетика • API SP • ACEA C3',
      price: 4250,
      inStock: true,
      stockQty: 12,
      popularity: 11,
      image: './assets/prod-oil.jpg',
      description:
        'Полностью синтетическое малозольное моторное масло Mobil 1 ESP 5W-30. Разработано для современных бензиновых и дизельных двигателей с сажевыми фильтрами (DPF) и каталитическими нейтрализаторами.',
      specRows: [
        ['Производитель', 'Mobil 1'],
        ['Артикул', '154285'],
        ['Вязкость SAE', '5W-30'],
        ['Объём', '4 л'],
        ['Допуски', 'API SP, ACEA C2/C3, VW 504.00/507.00, MB 229.52'],
      ],
    },
    {
      id: 'liquimoly-5w40',
      category: 'oils',
      brand: 'Liqui Moly',
      title: 'Моторное масло Liqui Moly Synthoil 5W-40 4л',
      sku: '1916',
      specs: 'ПАО-синтетика • ACEA A3/B4',
      price: 5890,
      inStock: true,
      stockQty: 7,
      popularity: 9,
      image: './assets/prod-oil.jpg',
      description:
        '100% ПАО-синтетическое моторное масло Liqui Moly Synthoil High Tech 5W-40. Обеспечивает стабильную масляную плёнку при высоких нагрузках и лёгкий пуск зимой.',
      specRows: [
        ['Производитель', 'Liqui Moly (Германия)'],
        ['Артикул', '1916'],
        ['Вязкость SAE', '5W-40'],
        ['Объём', '4 л'],
        ['Спецификация', 'API SM/CF, ACEA A3/B4'],
      ],
    },
    {
      id: 'brembo-disc-099772',
      category: 'brakes',
      brand: 'Brembo',
      title: 'Диск тормозной вентилируемый Brembo (пара)',
      sku: '09.9772.11',
      specs: 'Передняя ось • 312 мм • UV-покрытие',
      price: 5890,
      inStock: true,
      stockQty: 4,
      popularity: 10,
      image: './assets/prod-brakes.jpg',
      description:
        'Вентилируемые передние тормозные диски Brembo с антикоррозийным UV-покрытием. Высокоуглеродистый чугун снижает тепловую деформацию и вибрации при интенсивном торможении.',
      specRows: [
        ['Производитель', 'Brembo'],
        ['Артикул', '09.9772.11'],
        ['Ось установки', 'Передняя'],
        ['Диаметр', '312 мм'],
        ['Тип', 'Вентилируемый, с UV-покрытием'],
      ],
    },
    {
      id: 'brembo-pads-p85020',
      category: 'brakes',
      brand: 'Brembo',
      title: 'Тормозные колодки передние Brembo',
      sku: 'P85020',
      specs: 'Комплект 4 шт. • С датчиком износа',
      price: 3150,
      inStock: true,
      stockQty: 8,
      popularity: 8,
      image: './assets/prod-brakes.jpg',
      description:
        'Передние дисковые колодки Brembo с датчиком износа и противоскрипными пластинами. Обеспечивают предсказуемое торможение без перегрева и лишнего пыления.',
      specRows: [
        ['Производитель', 'Brembo'],
        ['Артикул', 'P85020'],
        ['Ось установки', 'Передняя'],
        ['Комплектация', '4 колодки + датчик износа'],
      ],
    },
    {
      id: 'nokian-hkpl9-r16',
      category: 'tires',
      brand: 'Nokian',
      title: 'Зимняя шина Nokian Tyres 205/55 R16',
      sku: 'T430129',
      specs: '205/55 R16 • Шипованная • 94T XL',
      price: 7650,
      inStock: true,
      stockQty: 8,
      popularity: 9,
      image: './assets/prod-tire.jpg',
      description:
        'Зимняя шипованная шина для уверенного сцепления на льду и укатанном снегу. Усиленная боковина (XL) защищает от пробоев на зимних дорогах.',
      specRows: [
        ['Производитель', 'Nokian Tyres'],
        ['Артикул', 'T430129'],
        ['Типоразмер', '205/55 R16'],
        ['Индекс нагрузки / скорости', '94T XL'],
        ['Сезонность', 'Зимняя шипованная'],
      ],
    },
    {
      id: 'mann-w712-95',
      category: 'filters',
      brand: 'Mann-Filter',
      title: 'Фильтр масляный Mann-Filter W 712/95',
      sku: 'W712/95',
      specs: 'VAG 1.4 / 1.6 TSI • Оригинал',
      price: 980,
      inStock: true,
      stockQty: 15,
      popularity: 10,
      image: './assets/prod-filter.jpg',
      description:
        'Оригинальный масляный фильтр Mann-Filter W 712/95 для двигателей Volkswagen, Skoda, Audi 1.4 TSI / 1.6 MPI. Оснащён обратным и перепускным клапанами заводской калибровки.',
      specRows: [
        ['Производитель', 'Mann-Filter'],
        ['Артикул', 'W712/95'],
        ['Применяемость', 'VAG 1.2 / 1.4 / 1.6 (VW, Skoda, Audi)'],
        ['Тип', 'Накручиваемый масляный фильтр'],
      ],
    },
  ];

  const state = {
    view: 'home',
    currentProductId: null,
    detailQty: 1,
    catalog: {
      category: 'all',
      sort: 'popular',
      priceMin: '',
      priceMax: '',
      brands: new Set(),
      capacities: new Set(),
      polarities: new Set(),
      inStockOnly: false,
      query: '',
    },
    cart: loadCart(),
    discountRate: 0,
  };

  function loadCart() {
    try {
      const saved = localStorage.getItem('autogeo_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('autogeo_cart', JSON.stringify(state.cart));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }

  function formatPrice(val) {
    return `${Number(val).toLocaleString('ru-RU')} ₽`;
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3400);
  }

  // View Switching & Hash Routing
  function switchView(viewName, options = {}) {
    state.view = viewName;

    document.querySelectorAll('.page-view').forEach((el) => {
      el.classList.toggle('is-active', el.id === `view-${viewName}`);
    });

    if (viewName === 'catalog' && options.category) {
      state.catalog.category = options.category;
    }

    // Update active nav underline
    document.querySelectorAll('.main-nav__link').forEach((link) => {
      const linkNav = link.dataset.nav;
      const linkCat = link.dataset.cat;
      let active = false;

      if (viewName === 'home' && linkNav === 'home') active = true;
      if (viewName === 'about' && linkNav === 'about' && !link.dataset.focus) active = true;
      if ((viewName === 'catalog' || viewName === 'product') && linkNav === 'catalog') {
        const activeCat =
          viewName === 'product'
            ? (PRODUCTS.find((p) => p.id === state.currentProductId)?.category || 'all')
            : state.catalog.category;
        if (activeCat === 'batteries' && linkCat === 'batteries') active = true;
        else if (activeCat === 'oils' && linkCat === 'oils') active = true;
        else if (activeCat !== 'batteries' && activeCat !== 'oils' && linkCat === 'all') {
          active = true;
        }
      }

      link.classList.toggle('is-active', active);
    });

    // Close mobile menu
    document.getElementById('mobile-nav').hidden = true;

    if (viewName === 'catalog') {
      renderCatalog();
    }

    if (options.focusId) {
      setTimeout(() => {
        const target = document.getElementById(options.focusId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Product Card Template
  function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';

    const stockClass = product.inStock ? 'product-card__stock' : 'product-card__stock product-card__stock--order';
    const stockText = product.inStock ? 'Самовывоз сегодня' : 'Под заказ 1–2 дня';

    card.innerHTML = `
      <div class="product-card__media" data-open-product="${product.id}">
        <img src="${product.image}" alt="${product.title}" loading="lazy">
      </div>
      <div class="product-card__sku">Арт. ${product.sku}</div>
      <h3 class="product-card__title" data-open-product="${product.id}">${product.title}</h3>
      <div class="product-card__specs">${product.specs}</div>
      <div class="${stockClass}">${stockText}</div>
      <div class="product-card__foot">
        <span class="product-card__price">${formatPrice(product.price)}</span>
        <button type="button" class="btn btn--primary" data-add-cart="${product.id}">В корзину</button>
      </div>
    `;
    return card;
  }

  function openProduct(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.currentProductId = productId;
    state.detailQty = 1;

    const catName = CATEGORY_NAMES[product.category] || 'Каталог';
    const catLink = document.getElementById('pd-cat-link');
    catLink.textContent = catName;
    catLink.dataset.cat = product.category;

    const allCatLink = document.getElementById('pd-all-cat-link');
    allCatLink.dataset.cat = product.category;

    document.getElementById('pd-crumb-title').textContent = product.title;
    const imgEl = document.getElementById('pd-image');
    imgEl.src = product.image;
    imgEl.alt = product.title;

    document.getElementById('pd-brand').textContent = product.brand;
    document.getElementById('pd-sku').textContent = product.sku;
    document.getElementById('pd-title').textContent = product.title;
    document.getElementById('pd-specs').textContent = product.specs;
    document.getElementById('pd-price').textContent = formatPrice(product.price);
    document.getElementById('pd-discount-note').textContent =
      `По карте клуба до −7%: от ${formatPrice(Math.round(product.price * 0.93))}`;

    const stockEl = document.getElementById('pd-stock');
    if (product.inStock) {
      stockEl.className = 'product-card__stock';
      stockEl.textContent = `Есть в наличии (${product.stockQty} шт.)`;
    } else {
      stockEl.className = 'product-card__stock product-card__stock--order';
      stockEl.textContent = 'Под заказ 1–2 дня';
    }

    document.getElementById('pd-qty-val').textContent = '1';
    document.getElementById('pd-description').textContent = product.description;

    const tableEl = document.getElementById('pd-specs-table');
    tableEl.innerHTML = (product.specRows || [])
      .map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`)
      .join('');

    // Reset tabs to Описание
    switchProductTab('desc');

    // Related products (same category first, then top popular)
    const relatedEl = document.getElementById('pd-related');
    relatedEl.innerHTML = '';
    const sameCat = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category);
    const others = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category);
    [...sameCat, ...others].slice(0, 4).forEach((rel) => relatedEl.appendChild(createProductCard(rel)));

    switchView('product');
  }

  function switchProductTab(tabKey) {
    document.querySelectorAll('.pd-tab').forEach((btn) => {
      const active = btn.dataset.pdTab === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    ['desc', 'specs', 'pickup'].forEach((key) => {
      const panel = document.getElementById(`pd-panel-${key}`);
      const active = key === tabKey;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
  }

  function renderHomeProducts() {
    const container = document.getElementById('home-products');
    container.innerHTML = '';
    const featuredIds = ['varta-d59-60', 'mobil1-esp-5w30', 'brembo-disc-099772', 'mann-w712-95'];
    featuredIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean)
      .forEach((product) => container.appendChild(createProductCard(product)));
  }

  function renderBrandCheckboxes() {
    const container = document.getElementById('filter-brands');
    const brands = Array.from(new Set(PRODUCTS.map((p) => p.brand)));
    container.innerHTML = brands
      .map(
        (b) => `
      <label class="checkbox-item">
        <input type="checkbox" value="${b}" class="brand-check" ${state.catalog.brands.has(b) ? 'checked' : ''}>
        <span>${b}</span>
      </label>
    `
      )
      .join('');
  }

  function getFilteredProducts() {
    const c = state.catalog;
    const min = c.priceMin !== '' ? Number(c.priceMin) : null;
    const max = c.priceMax !== '' ? Number(c.priceMax) : null;
    const q = c.query.trim().toLowerCase();

    let list = PRODUCTS.filter((p) => {
      if (c.category !== 'all' && p.category !== c.category) return false;
      if (min !== null && p.price < min) return false;
      if (max !== null && p.price > max) return false;
      if (c.brands.size > 0 && !c.brands.has(p.brand)) return false;
      if (c.capacities.size > 0 && (!p.capacity || !c.capacities.has(p.capacity))) return false;
      if (c.polarities.size > 0 && (!p.polarity || !c.polarities.has(p.polarity))) return false;
      if (c.inStockOnly && !p.inStock) return false;
      if (q) {
        const hay = `${p.title} ${p.sku} ${p.brand} ${p.specs}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (c.sort === 'price_asc') list.sort((a, b) => a.price - b.price);
    else if (c.sort === 'price_desc') list.sort((a, b) => b.price - a.price);
    else if (c.sort === 'instock') list.sort((a, b) => Number(b.inStock) - Number(a.inStock) || b.popularity - a.popularity);
    else list.sort((a, b) => b.popularity - a.popularity);

    return list;
  }

  function renderCatalog() {
    const catName = CATEGORY_NAMES[state.catalog.category] || 'Каталог автозапчастей';
    document.getElementById('catalog-h1').textContent =
      state.catalog.category === 'all' ? 'Каталог автозапчастей' : catName;
    document.getElementById('catalog-crumb').textContent = catName;

    // Sync category pills
    document.querySelectorAll('#filter-categories .filter-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.cat === state.catalog.category);
    });

    // Show/hide battery-only specs when non-battery category is chosen
    const showBatterySpecs = state.catalog.category === 'all' || state.catalog.category === 'batteries';
    document.getElementById('battery-specs-group').hidden = !showBatterySpecs;
    document.getElementById('battery-polarity-group').hidden = !showBatterySpecs;

    // Search banner
    const searchBar = document.getElementById('active-search-bar');
    if (state.catalog.query.trim()) {
      searchBar.hidden = false;
      document.getElementById('active-search-query').textContent = state.catalog.query;
    } else {
      searchBar.hidden = true;
    }

    const items = getFilteredProducts();
    const countWord =
      items.length === 1 ? 'товар' : items.length >= 2 && items.length <= 4 ? 'товара' : 'товаров';
    document.getElementById('catalog-count').textContent = `${items.length} ${countWord}`;

    const grid = document.getElementById('catalog-products');
    const empty = document.getElementById('catalog-empty');
    grid.innerHTML = '';

    if (items.length === 0) {
      empty.hidden = false;
    } else {
      empty.hidden = true;
      items.forEach((p) => grid.appendChild(createProductCard(p)));
    }
  }

  function resetFilters() {
    state.catalog.category = 'all';
    state.catalog.priceMin = '';
    state.catalog.priceMax = '';
    state.catalog.brands.clear();
    state.catalog.capacities.clear();
    state.catalog.polarities.clear();
    state.catalog.inStockOnly = false;
    state.catalog.query = '';

    document.getElementById('filter-price-min').value = '';
    document.getElementById('filter-price-max').value = '';
    document.getElementById('filter-instock-only').checked = false;
    document.querySelectorAll('.brand-check, .cap-check, .pol-check').forEach((cb) => {
      cb.checked = false;
    });
    renderCatalog();
  }

  // Cart Logic
  function addToCart(productId, qty = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) existing.qty += qty;
    else state.cart.push({ id: productId, qty });

    saveCart();
    renderCart();
    showToast(`Добавлено в корзину: ${product.title}`);
  }

  function updateCartQty(productId, delta) {
    const idx = state.cart.findIndex((i) => i.id === productId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').textContent = totalCount;

    const emptyEl = document.getElementById('cart-empty');
    const itemsEl = document.getElementById('cart-items');
    const footEl = document.getElementById('cart-foot');

    if (state.cart.length === 0) {
      emptyEl.hidden = false;
      itemsEl.innerHTML = '';
      footEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    footEl.hidden = false;

    let subtotal = 0;
    itemsEl.innerHTML = '';

    state.cart.forEach((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return;
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;

      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="cart-item__img">
        <div>
          <h4 class="cart-item__title">${product.title}</h4>
          <div class="cart-item__sku">Арт. ${product.sku}</div>
          <div class="cart-item__controls">
            <div class="qty-box">
              <button type="button" data-qty-dec="${product.id}" aria-label="Уменьшить">−</button>
              <span>${entry.qty}</span>
              <button type="button" data-qty-inc="${product.id}" aria-label="Увеличить">+</button>
            </div>
            <span class="cart-item__price">${formatPrice(lineTotal)}</span>
          </div>
          <button type="button" class="cart-item__remove" data-remove-cart="${product.id}">Удалить</button>
        </div>
      `;
      itemsEl.appendChild(row);
    });

    const discount = Math.round(subtotal * state.discountRate);
    const total = subtotal - discount;

    document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
    const discountRow = document.getElementById('cart-discount-row');
    if (discount > 0) {
      discountRow.hidden = false;
      document.getElementById('cart-discount').textContent = `−${formatPrice(discount)}`;
    } else {
      discountRow.hidden = true;
    }
    document.getElementById('cart-total').textContent = formatPrice(total);
  }

  function openCart() {
    document.getElementById('cart-backdrop').hidden = false;
    document.getElementById('cart-drawer').hidden = false;
  }

  function closeCart() {
    document.getElementById('cart-backdrop').hidden = true;
    document.getElementById('cart-drawer').hidden = true;
  }

  // Modal Logic
  function openModal(type, prefill = '') {
    const titleEl = document.getElementById('modal-title');
    const descEl = document.getElementById('modal-desc');
    const detailsEl = document.getElementById('modal-details');
    const submitBtn = document.getElementById('modal-submit-btn');

    if (type === 'b2b') {
      titleEl.textContent = 'Счёт для юридического лица (НДС 5%)';
      descEl.textContent = 'Оставьте номер телефона и ИНН организации — подготовим счёт и применим скидку 7% по корпоративной карте.';
      detailsEl.placeholder = 'ИНН организации или список артикулов';
      submitBtn.textContent = 'Запросить счёт';
    } else if (type === 'oneclick') {
      titleEl.textContent = 'Купить в 1 клик';
      descEl.textContent = 'Забронируем товар на пункте самовывоза (ул. Красных Зорь, 21) и перезвоним для подтверждения.';
      detailsEl.placeholder = 'Товар и количество';
      submitBtn.textContent = 'Забронировать товар';
    } else {
      titleEl.textContent = 'Консультация и подбор запчастей';
      descEl.textContent = 'Укажите телефон и данные автомобиля — специалист проверит наличие на ул. Красных Зорь, 21 и перезвонит за 10 минут.';
      detailsEl.placeholder = 'Марка авто, нужная деталь или артикул';
      submitBtn.textContent = 'Перезвоните мне';
    }

    detailsEl.value = prefill;
    document.getElementById('modal-backdrop').hidden = false;
    document.getElementById('request-modal').hidden = false;
  }

  function closeModal() {
    document.getElementById('modal-backdrop').hidden = true;
    document.getElementById('request-modal').hidden = true;
  }

  // Event Wiring
  function init() {
    renderHomeProducts();
    renderBrandCheckboxes();
    renderCart();

    // Global click delegation
    document.addEventListener('click', (e) => {
      const navTarget = e.target.closest('[data-nav]');
      if (navTarget) {
        e.preventDefault();
        const view = navTarget.dataset.nav;
        const cat = navTarget.dataset.cat;
        const focus = navTarget.dataset.focus;
        const focusMap = { pickup: 'section-pickup', b2b: 'section-b2b', discount: 'section-discount' };
        switchView(view, { category: cat, focusId: focus ? focusMap[focus] : undefined });
        return;
      }

      const catTile = e.target.closest('[data-open-cat]');
      if (catTile) {
        state.catalog.query = '';
        switchView('catalog', { category: catTile.dataset.openCat });
        return;
      }

      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCart);
        return;
      }

      const openProdTarget = e.target.closest('[data-open-product]');
      if (openProdTarget) {
        openProduct(openProdTarget.dataset.openProduct);
        return;
      }

      const incBtn = e.target.closest('[data-qty-inc]');
      if (incBtn) {
        updateCartQty(incBtn.dataset.qtyInc, 1);
        return;
      }

      const decBtn = e.target.closest('[data-qty-dec]');
      if (decBtn) {
        updateCartQty(decBtn.dataset.qtyDec, -1);
        return;
      }

      const remBtn = e.target.closest('[data-remove-cart]');
      if (remBtn) {
        state.cart = state.cart.filter((i) => i.id !== remBtn.dataset.removeCart);
        saveCart();
        renderCart();
        return;
      }

      const modalTrigger = e.target.closest('[data-modal]');
      if (modalTrigger) {
        openModal(modalTrigger.dataset.modal);
        return;
      }
    });

    // Product Detail Controls
    document.getElementById('pd-back-btn').addEventListener('click', () => {
      const product = PRODUCTS.find((p) => p.id === state.currentProductId);
      switchView('catalog', { category: product ? product.category : 'all' });
    });

    document.getElementById('pd-qty-dec').addEventListener('click', () => {
      if (state.detailQty > 1) {
        state.detailQty -= 1;
        document.getElementById('pd-qty-val').textContent = state.detailQty;
      }
    });

    document.getElementById('pd-qty-inc').addEventListener('click', () => {
      state.detailQty += 1;
      document.getElementById('pd-qty-val').textContent = state.detailQty;
    });

    document.getElementById('pd-add-cart').addEventListener('click', () => {
      if (state.currentProductId) {
        addToCart(state.currentProductId, state.detailQty);
      }
    });

    document.getElementById('pd-one-click').addEventListener('click', () => {
      const product = PRODUCTS.find((p) => p.id === state.currentProductId);
      if (!product) return;
      openModal('oneclick', `${product.title} (Арт. ${product.sku}) × ${state.detailQty} шт.`);
    });

    document.querySelectorAll('.pd-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchProductTab(tab.dataset.pdTab));
    });

    // Hero Search Submit
    document.getElementById('hero-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('hero-search-input').value.trim();
      state.catalog.query = val;
      switchView('catalog', { category: 'all' });
    });

    document.getElementById('header-search-btn').addEventListener('click', () => {
      switchView('catalog', { category: 'all' });
    });

    // Catalog Controls
    document.querySelectorAll('.sort-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.catalog.sort = btn.dataset.sort;
        document.querySelectorAll('.sort-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderCatalog();
      });
    });

    document.getElementById('filter-categories').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      state.catalog.category = btn.dataset.cat;
      renderCatalog();
    });

    document.getElementById('filter-price-min').addEventListener('input', (e) => {
      state.catalog.priceMin = e.target.value;
      renderCatalog();
    });

    document.getElementById('filter-price-max').addEventListener('input', (e) => {
      state.catalog.priceMax = e.target.value;
      renderCatalog();
    });

    document.getElementById('filter-brands').addEventListener('change', (e) => {
      if (!e.target.classList.contains('brand-check')) return;
      if (e.target.checked) state.catalog.brands.add(e.target.value);
      else state.catalog.brands.delete(e.target.value);
      renderCatalog();
    });

    document.getElementById('battery-specs-group').addEventListener('change', (e) => {
      if (!e.target.classList.contains('cap-check')) return;
      if (e.target.checked) state.catalog.capacities.add(e.target.value);
      else state.catalog.capacities.delete(e.target.value);
      renderCatalog();
    });

    document.getElementById('battery-polarity-group').addEventListener('change', (e) => {
      if (!e.target.classList.contains('pol-check')) return;
      if (e.target.checked) state.catalog.polarities.add(e.target.value);
      else state.catalog.polarities.delete(e.target.value);
      renderCatalog();
    });

    document.getElementById('filter-instock-only').addEventListener('change', (e) => {
      state.catalog.inStockOnly = e.target.checked;
      renderCatalog();
    });

    document.getElementById('reset-filters-btn').addEventListener('click', resetFilters);
    document.getElementById('empty-reset-btn').addEventListener('click', resetFilters);
    document.getElementById('clear-search-btn').addEventListener('click', () => {
      state.catalog.query = '';
      renderCatalog();
    });

    // Mobile Menu & Mobile Filters
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      const nav = document.getElementById('mobile-nav');
      nav.hidden = !nav.hidden;
    });

    document.getElementById('mobile-filter-toggle').addEventListener('click', () => {
      document.getElementById('filter-sidebar').classList.toggle('is-open');
    });

    // Cart Drawer & Discount
    document.getElementById('open-cart-btn').addEventListener('click', openCart);
    document.getElementById('close-cart-btn').addEventListener('click', closeCart);
    document.getElementById('cart-backdrop').addEventListener('click', closeCart);
    document.getElementById('cart-go-catalog').addEventListener('click', () => {
      closeCart();
      switchView('catalog', { category: 'all' });
    });

    document.getElementById('discount-select').addEventListener('change', (e) => {
      state.discountRate = Number(e.target.value);
      renderCart();
    });

    document.getElementById('cart-checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = document.getElementById('cart-phone').value.trim();
      if (!phone) return;
      state.cart = [];
      saveCart();
      renderCart();
      closeCart();
      e.target.reset();
      showToast('Заказ оформлен! Ждём вас на самовывоз: ул. Красных Зорь, 21.');
    });

    // Modal & About Forms
    document.getElementById('close-modal-btn').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', closeModal);

    document.getElementById('modal-form').addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      e.target.reset();
      showToast('Заявка принята! Специалист перезвонит в течение 10 минут.');
    });

    document.getElementById('about-callback-form').addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showToast('Заявка отправлена! Мы скоро свяжемся с вами.');
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
