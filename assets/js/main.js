/* ==========================================================================
   Уральский фастфуд — демо-лендинг
   Меню, корзина, подарок и передача заказа в Telegram. Без бэкенда.
   ========================================================================== */

(function () {
  'use strict';

  var SITE_URL = 'https://onton374-sketch.github.io/uralfastfood-demo/';
  var GIFT_MIN = 2500;
  var STORAGE_KEY = 'uralfastfood_cart_v1';

  /* ------------------------------------------------------------------------
     Меню
     ------------------------------------------------------------------------ */

  var MENU = [
    {
      id: 'pizza',
      title: 'Пицца 30 см',
      items: [
        {
          id: 'p-margarita', name: 'Маргарита', full: 'Пицца «Маргарита» 30 см', price: 669, weight: '565 г', img: 'p-margarita',
          desc: 'Тесто, соус: томатный. <b>Начинка:</b> моцарелла, томаты свежие, масло базилика, соль, перец.'
        },
        {
          id: 'p-pepperoni', name: 'Пепперони', full: 'Пицца «Пепперони» 30 см', price: 740, weight: '530 г', img: 'p-pepperoni',
          desc: 'Тесто, соус: томатный. <b>Начинка:</b> моцарелла, пепперони.'
        },
        {
          id: 'p-cheese4', name: 'Четыре сыра', full: 'Пицца «Четыре сыра» 30 см', price: 779, weight: '570 г', img: 'p-cheese4',
          desc: 'Тесто, соус: сливочный. <b>Начинка:</b> моцарелла, пармезан, горгонзола, чеддер.'
        },
        {
          id: 'p-ham-mush', name: 'Ветчина и грибы', full: 'Пицца «Ветчина и грибы» 30 см', price: 640, weight: '670 г', img: 'p-ham-mush',
          desc: 'Тесто, соус: томатный. <b>Начинка:</b> моцарелла, ветчина, шампиньоны.'
        },
        {
          id: 'p-hawaiian', name: 'Гавайская', full: 'Пицца «Гавайская» 30 см', price: 620, weight: '660 г', img: 'p-hawaiian',
          desc: 'Тесто, соус: сливочный. <b>Начинка:</b> моцарелла, ананас, чеддер, курица копчёная, манго-соус.'
        },
        {
          id: 'p-diavola', name: 'Дьябла', full: 'Пицца «Дьябла» 30 см', price: 870, weight: '625 г', img: 'p-diavola',
          desc: 'Тесто, соус: томатный. <b>Начинка:</b> моцарелла, пепперони, перец халапеньо, табаско, охотничьи колбаски, бекон, перец болгарский.'
        },
        {
          id: 'p-ranch', name: 'Цыплёнок ранч', full: 'Пицца «Цыплёнок ранч» 30 см', price: 790, weight: '690 г', img: 'p-ranch',
          desc: 'Тесто, соус: сливочный. <b>Начинка:</b> моцарелла, курица копчёная, перец болгарский, красный лук, соус ранч чесночный.'
        },
        {
          id: 'p-pear', name: 'Груша горгонзола', full: 'Пицца «Груша горгонзола» 30 см', price: 640, weight: '605 г', img: 'p-pear',
          desc: 'Тесто, соус: сливочный. <b>Начинка:</b> моцарелла, груша сладкая, сыр дор блю, кедровый орех, мёд.'
        },
        {
          id: 'p-carbonara', name: 'Карбонара', full: 'Пицца «Карбонара» 30 см', price: 640, weight: '600 г', img: 'p-carbonara',
          desc: 'Тесто, соус: сливочный. <b>Начинка:</b> моцарелла, ветчина, бекон, пармезан.'
        },
        {
          id: 'p-caesar', name: 'Пицца Цезарь', full: 'Пицца «Цезарь» 30 см', price: 765, weight: '620 г', img: 'p-caesar',
          desc: 'Тесто, соус: цезарь. <b>Начинка:</b> моцарелла, курица, айсберг салат, черри помидоры, пармезан.'
        },
        {
          id: 'p-4season', name: 'Четыре сезона', full: 'Пицца «Четыре сезона» 30 см', price: 780, weight: '630 г', img: 'p-4season',
          desc: '<b>4 вкуса:</b> Цыплёнок ранч, Ветчина и грибы, Карбонара, Четыре сыра.'
        }
      ]
    },
    {
      id: 'hotdogs',
      title: 'Хот-доги',
      items: [
        {
          id: 'd-classic', name: 'Хот-дог классический', price: 250, weight: '260 г', img: 'd-classic',
          desc: '<b>Состав:</b> куриная колбаска, морковь по-корейски, соусы сырный и BBQ, булочка с кунжутом.'
        },
        {
          id: 'd-ural', name: 'Хот-дог «Уральский»', price: 350, weight: '290 г', img: 'd-ural',
          desc: '<b>Состав:</b> куриная колбаска, морковь по-корейски, солёный огурчик, соусы сырный и BBQ, жареный лук, булочка с кунжутом.'
        },
        {
          id: 'd-beef', name: 'Хот-дог с рваной говядиной', price: 400, weight: '240 г', img: 'd-beef',
          desc: '<b>Состав:</b> фирменный соус, малосольный огурчик, рваная говядина, фри-лук.'
        },
        {
          id: 'd-french', name: 'Френч-дог', price: 300, weight: '180 г', img: 'd-french',
          desc: '<b>Состав:</b> куриная колбаска, кетчуп и медовая горчица, булочка.'
        }
      ]
    },
    {
      id: 'shawarma',
      title: 'Шаурма',
      items: [
        {
          id: 's-classic', name: 'Шаурма классическая', full: 'Шаурма классическая', img: 's-classic',
          desc: '<b>Состав:</b> курица или свинина, свежий огурчик и помидор, фирменный белый соус, лаваш.',
          variants: [
            { id: 'medium', label: 'Средняя', price: 440, weight: '390 г' },
            { id: 'big', label: 'Большая', price: 450, weight: '440 г' }
          ]
        },
        {
          id: 's-ural', name: 'Фирменная «Уральская»', price: 510, weight: '410 г', img: 's-ural',
          desc: '<b>Состав:</b> курица с сыром, картофель фри, солёный огурчик, свежий помидор, сырный соус, фирменный белый соус, лаваш.'
        }
      ]
    },
    {
      id: 'burgers',
      title: 'Бургеры',
      items: [
        {
          id: 'b-cheese', name: 'Чизбургер', price: 480, weight: '270 г', img: 'b-cheese',
          desc: '<b>Состав:</b> котлета из мраморной говядины, хрустящий солёный огурчик, свежий помидор, салат айсберг, сыр, брусничный соус, булочка с кунжутом.'
        },
        {
          id: 'b-ural', name: 'Уральский бургер', full: 'Бургер «Уральский»', price: 650, weight: '380 г', img: 'b-ural',
          desc: '<b>Состав:</b> котлета из мраморной говядины, хрустящий солёный огурчик, свежий помидор, салат айсберг, сыр, брусничный соус, булочка с кунжутом, бекон, брусничное варенье, соус BBQ.'
        },
        {
          id: 'b-chef', name: 'Шеф-бургер', price: 850, weight: '400 г', img: 'b-chef',
          desc: '<b>Состав:</b> две котлеты, сыр, бекон, яйцо, брусничное варенье, сырный соус.'
        },
        {
          id: 'b-chicken', name: 'Чикенбургер', price: 450, weight: '260 г', img: 'b-chicken',
          desc: '<b>Состав:</b> филе грудки в панировке, свежий огурец и помидор, салат айсберг, сыр, соус сырный и кетчуп.'
        },
        {
          id: 'b-hunter', name: 'Чизбургер охотника', price: 550, weight: '320 г', img: 'b-hunter',
          desc: '<b>Состав:</b> булочка, солёный огурчик, айсберг, свежий томат, котлета из мраморной говядины, охотничьи колбаски, жареный лук, сыр, соус сырный, сыр моцарелла.'
        },
        {
          id: 'b-pulled', name: 'Бургер из рваной говядины', price: 850, weight: '290 г', img: 'b-pulled',
          desc: '<b>Состав:</b> булочка, помидор свежий, бургерный соус, рваная говядина, солёный огурчик, сыр, айсберг.'
        }
      ]
    },
    {
      id: 'salads',
      title: 'Салаты',
      items: [
        {
          id: 'sal-eggplant', name: 'Салат с хрустящими баклажанами', price: 450, weight: '400 г', img: 'sal-eggplant',
          desc: '<b>Состав:</b> баклажан, руккола, томаты черри, кунжут. <b>Заправка:</b> сладкий чили с апельсином.'
        },
        {
          id: 'sal-caesar-ch', name: 'Цезарь с курицей', full: 'Салат «Цезарь» с курицей', price: 350, weight: '280 г', img: 'sal-caesar-ch',
          desc: '<b>Состав:</b> айсберг, томаты черри, пармезан, курица, соус цезарь, сухари.'
        },
        {
          id: 'sal-caesar-sh', name: 'Цезарь с креветками', full: 'Салат «Цезарь» с креветками', price: 380, weight: '280 г', img: 'sal-caesar-sh',
          desc: '<b>Состав:</b> айсберг, томаты черри, пармезан, креветки, соус цезарь, сухари.'
        }
      ]
    },
    {
      id: 'snacks',
      title: 'Снеки',
      items: [
        { id: 'sn-fries', name: 'Картофель фри', price: 200, weight: '300 г', img: 'sn-fries', desc: '' },
        { id: 'sn-sticks', name: 'Сырные палочки', price: 300, weight: '6 шт', img: 'sn-sticks', desc: '' },
        { id: 'sn-nuggets', name: 'Наггетсы', price: 300, weight: '6 шт', img: 'sn-nuggets', desc: '' },
        {
          id: 'sn-ribs', name: 'Рёбра BBQ', price: 1290, weight: '680 г', img: 'sn-ribs',
          desc: 'Острые или неострые. Подаются с картофельными дольками.'
        }
      ]
    },
    {
      id: 'kids',
      title: 'Детское комбо',
      items: [
        {
          id: 'k-combo', name: 'Чикенбургер + картофель фри', price: 490, weight: '250 г', img: 'k-combo',
          desc: '<b>Состав:</b> котлета куриная, свежий помидор, свежий огурец, айсберг, сырный соус, кетчуп, булочка с кунжутом. Соус к картофелю фри — кетчуп.'
        }
      ]
    }
  ];

  var GIFTS = {
    pepperoni: { label: 'Пепперони', full: 'Пицца «Пепперони» 30 см', img: 'p-pepperoni' },
    margarita: { label: 'Маргарита', full: 'Пицца «Маргарита» 30 см', img: 'p-margarita' }
  };

  var UNITS = new Map();
  MENU.forEach(function (cat) {
    cat.items.forEach(function (item) {
      if (item.variants) {
        item.variants.forEach(function (v) {
          UNITS.set(item.id + ':' + v.id, {
            key: item.id + ':' + v.id,
            item: item,
            variant: v,
            variantLabel: v.label,
            price: v.price,
            img: item.img,
            full: item.full || item.name,
            weight: v.weight,
            category: cat.title
          });
        });
      } else {
        UNITS.set(item.id, {
          key: item.id,
          item: item,
          variant: null,
          variantLabel: '',
          price: item.price,
          img: item.img,
          full: item.full || item.name,
          weight: item.weight,
          category: cat.title
        });
      }
    });
  });
  var TOTAL_POSITIONS = MENU.reduce(function (sum, cat) { return sum + cat.items.length; }, 0);

  /* ------------------------------------------------------------------------
     Утилиты
     ------------------------------------------------------------------------ */

  var fmt = new Intl.NumberFormat('ru-RU');
  function money(n) { return fmt.format(n) + ' ₽'; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function plural(n, one, few, many) {
    var n10 = n % 10, n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
    return many;
  }
  function icon(name, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  /* ------------------------------------------------------------------------
     Состояние корзины
     ------------------------------------------------------------------------ */

  var state = { items: [], gift: null };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.items)) return;
      data.items.forEach(function (row) {
        if (!row || !UNITS.has(row.key)) return;
        var qty = Math.max(0, Math.min(99, parseInt(row.qty, 10) || 0));
        if (qty > 0) state.items.push({ key: row.key, qty: qty });
      });
      if (data.gift && GIFTS[data.gift]) {
        state.gift = data.gift;
      }
    } catch (e) { /* localStorage может быть недоступен */ }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function getQty(key) {
    for (var i = 0; i < state.items.length; i++) {
      if (state.items[i].key === key) return state.items[i].qty;
    }
    return 0;
  }

  function setQty(key, qty) {
    qty = Math.max(0, Math.min(99, qty));
    var found = false;
    for (var i = 0; i < state.items.length; i++) {
      if (state.items[i].key === key) {
        found = true;
        if (qty === 0) state.items.splice(i, 1);
        else state.items[i].qty = qty;
        break;
      }
    }
    if (!found && qty > 0) state.items.push({ key: key, qty: qty });
  }

  function changeQty(key, delta) {
    if (!UNITS.has(key)) return;
    setQty(key, getQty(key) + delta);
    afterChange();
  }

  function addKey(key) {
    if (!UNITS.has(key)) return;
    setQty(key, getQty(key) + 1);
    afterChange();
  }

  function totals() {
    var subtotal = 0, count = 0;
    state.items.forEach(function (row) {
      var unit = UNITS.get(row.key);
      if (!unit) return;
      subtotal += unit.price * row.qty;
      count += row.qty;
    });
    var eligible = subtotal >= GIFT_MIN;
    if (!eligible && state.gift) state.gift = null;
    return { subtotal: subtotal, count: count, eligible: eligible };
  }

  function afterChange() {
    totals();
    saveState();
    updateControls();
    updateBadges();
    renderCart();
  }

  /* ------------------------------------------------------------------------
     Отрисовка меню
     ------------------------------------------------------------------------ */

  function weightHtml(text, first) {
    return '<span class="dish__weight' + (first ? ' dish__weight--first' : '') + '">' + esc(text) + '</span>';
  }

  function menuItemHtml(item) {
    var descHtml = '';
    if (item.variants) {
      if (item.desc) descHtml = '<p class="dish__desc">' + item.desc + '</p>';
      var sizes = item.variants.map(function (v) {
        var key = item.id + ':' + v.id;
        return '<div class="size-row">' +
          '<span class="size-row__label">' + esc(v.label) + ' <em>' + esc(v.weight) + '</em></span>' +
          '<div data-ctrl="' + key + '"></div>' +
        '</div>';
      }).join('');
      var prices = item.variants.map(function (v) { return v.price; });
      var minPrice = Math.min.apply(null, prices);
      return '<article class="dish dish--sizes" data-dish="' + item.id + '">' +
        '<div class="dish__photo"><img src="assets/img/menu/' + item.img + '.webp" alt="' + esc(item.name) + '" width="400" height="400" loading="lazy" decoding="async"></div>' +
        '<div class="dish__body">' +
          '<h4 class="dish__name">' + esc(item.name) + '</h4>' +
          descHtml +
        '</div>' +
        '<div class="dish__action">' +
          '<span class="dish__price">от ' + fmt.format(minPrice) + '<i>₽</i></span>' +
          '<button class="add-btn" type="button" data-toggle-sizes aria-expanded="false" aria-label="Выбрать размер: ' + esc(item.name) + '">' + icon('plus') + '</button>' +
        '</div>' +
        '<div class="dish__sizes">' + sizes + '</div>' +
      '</article>';
    }

    var key = item.id;
    if (item.desc) {
      descHtml = '<p class="dish__desc">' + item.desc + weightHtml(item.weight, false) + '</p>';
    } else {
      descHtml = '<p class="dish__desc">' + weightHtml(item.weight, true) + '</p>';
    }
    return '<article class="dish" data-dish="' + item.id + '">' +
      '<div class="dish__photo"><img src="assets/img/menu/' + item.img + '.webp" alt="' + esc(item.name) + '" width="400" height="400" loading="lazy" decoding="async"></div>' +
      '<div class="dish__body">' +
        '<h4 class="dish__name">' + esc(item.name) + '</h4>' +
        descHtml +
      '</div>' +
      '<div class="dish__action">' +
        '<span class="dish__price">' + fmt.format(item.price) + '<i>₽</i></span>' +
        '<div data-ctrl="' + key + '"></div>' +
      '</div>' +
    '</article>';
  }

  function renderMenu() {
    var grid = document.getElementById('menuGrid');
    var pills = document.querySelector('[data-pills]');
    if (!grid || !pills) return;

    var menuHtml = '';
    var pillsHtml = '<button class="pill" type="button" data-filter="all" aria-pressed="true">Всё меню <span class="pill__n">' + TOTAL_POSITIONS + '</span></button>';

    MENU.forEach(function (cat) {
      pillsHtml += '<button class="pill" type="button" data-filter="' + cat.id + '" aria-pressed="false">' + esc(cat.title) +
        ' <span class="pill__n">' + cat.items.length + '</span></button>';

      var itemsHtml = cat.items.map(menuItemHtml).join('');
      menuHtml += '<section class="cat" data-cat="' + cat.id + '" aria-label="' + esc(cat.title) + '">' +
        '<div class="cat__head">' +
          '<h3 class="cat__title">' + esc(cat.title) + '</h3>' +
          '<span class="cat__rule" aria-hidden="true"></span>' +
          '<span class="cat__count">' + cat.items.length + '</span>' +
        '</div>' +
        itemsHtml +
      '</section>';
    });

    grid.innerHTML = menuHtml;
    pills.innerHTML = pillsHtml;
  }

  function ctrlHtml(key) {
    var unit = UNITS.get(key);
    if (!unit) return '';
    var qty = getQty(key);
    if (qty === 0) {
      if (unit.variant) {
        return '<button class="size-add" type="button" data-add="' + key + '" aria-label="Добавить: ' + esc(unit.full + ' ' + unit.variantLabel) + '">' +
          icon('plus') + '<span>' + fmt.format(unit.price) + ' ₽</span></button>';
      }
      return '<button class="add-btn" type="button" data-add="' + key + '" aria-label="Добавить в корзину: ' + esc(unit.full) + '">' + icon('plus') + '</button>';
    }
    return '<span class="stepper' + (unit.variant ? ' stepper--sm' : '') + '">' +
      '<button class="stepper__btn" type="button" data-step="-1" data-key="' + key + '" aria-label="Уменьшить количество: ' + esc(unit.full) + '">' + icon('minus') + '</button>' +
      '<span class="stepper__qty" aria-live="polite">' + qty + '</span>' +
      '<button class="stepper__btn stepper__btn--plus" type="button" data-step="1" data-key="' + key + '" aria-label="Увеличить количество: ' + esc(unit.full) + '">' + icon('plus') + '</button>' +
    '</span>';
  }

  function updateControls() {
    var nodes = document.querySelectorAll('[data-ctrl]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-ctrl');
      var html = ctrlHtml(key);
      if (nodes[i].innerHTML !== html) nodes[i].innerHTML = html;
    }
  }

  function updateBadges() {
    var t = totals();
    var countNodes = document.querySelectorAll('[data-cart-count]');
    for (var i = 0; i < countNodes.length; i++) {
      var el = countNodes[i];
      el.textContent = t.count;
      if (el.classList.contains('cart-btn__count')) el.hidden = t.count === 0;
    }
    var totalNodes = document.querySelectorAll('[data-cart-total]');
    for (var j = 0; j < totalNodes.length; j++) {
      totalNodes[j].textContent = money(t.subtotal);
    }
    var cartBtn = document.querySelector('.cart-btn');
    var mobibar = document.querySelector('.mobibar');
    if (cartBtn) cartBtn.setAttribute('aria-label', t.count ? 'Открыть корзину, товаров: ' + t.count : 'Открыть корзину');
    if (mobibar) {
      mobibar.classList.toggle('is-show', t.count > 0);
      mobibar.setAttribute('aria-label', t.count ? 'Открыть корзину, товаров: ' + t.count + ', сумма ' + money(t.subtotal) : 'Открыть корзину');
      mobibar.tabIndex = t.count > 0 ? 0 : -1;
      mobibar.setAttribute('aria-hidden', t.count > 0 ? 'false' : 'true');
    }
    document.body.classList.toggle('has-items', t.count > 0);
  }

  /* ------------------------------------------------------------------------
     Корзина
     ------------------------------------------------------------------------ */

  var layer, cartEl, backdrop, lastFocus = null, cartCloseTimer = null;

  function cartUnitTitle(unit) {
    return unit.full + (unit.variantLabel ? ' (' + unit.variantLabel + ')' : '');
  }

  function telegramShareLink(message) {
    // Демо-режим: открывает Telegram с готовым текстом заказа.
    // Когда появится бот или приём заказов, сюда подставится прямая ссылка на него.
    return 'https://t.me/share/url?url=' + encodeURIComponent(SITE_URL) + '&text=' + encodeURIComponent(message);
  }

  function buildOrderMessage(t) {
    var lines = ['Здравствуйте! Хочу заказать с сайта:', ''];
    var n = 0;
    state.items.forEach(function (row) {
      var unit = UNITS.get(row.key);
      if (!unit) return;
      n += 1;
      lines.push(n + '. ' + cartUnitTitle(unit) + ' — ' + row.qty + ' шт. — ' + money(unit.price * row.qty));
    });
    if (state.gift && GIFTS[state.gift] && t.eligible) {
      n += 1;
      lines.push(n + '. Подарок: ' + GIFTS[state.gift].full + ' — 0 ₽');
    }
    lines.push('');
    lines.push('Итого: ' + money(t.subtotal));
    lines.push('');
    lines.push('Подтвердите, пожалуйста, заказ.');
    return lines.join('\n');
  }

  function itemRowHtml(row) {
    var unit = UNITS.get(row.key);
    if (!unit) return '';
    return '<div class="cart-item">' +
      '<img class="cart-item__img" src="assets/img/menu/' + unit.img + '.webp" alt="" width="58" height="58" loading="lazy">' +
      '<div class="cart-item__main">' +
        '<div class="cart-item__top">' +
          '<div class="cart-item__name">' + esc(cartUnitTitle(unit)) + ' <em>' + esc(unit.weight) + '</em></div>' +
          '<button class="cart-item__rm" type="button" data-remove="' + row.key + '" aria-label="Удалить: ' + esc(cartUnitTitle(unit)) + '">' + icon('trash') + '</button>' +
        '</div>' +
        '<div class="cart-item__bottom">' +
          '<span class="stepper stepper--sm">' +
            '<button class="stepper__btn" type="button" data-step="-1" data-key="' + row.key + '" aria-label="Уменьшить количество">' + icon('minus') + '</button>' +
            '<span class="stepper__qty">' + row.qty + '</span>' +
            '<button class="stepper__btn stepper__btn--plus" type="button" data-step="1" data-key="' + row.key + '" aria-label="Увеличить количество">' + icon('plus') + '</button>' +
          '</span>' +
          '<span class="cart-item__price">' + money(unit.price * row.qty) + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function giftRowHtml(giftKey) {
    var gift = GIFTS[giftKey];
    if (!gift) return '';
    return '<div class="cart-item cart-item--gift">' +
      '<img class="cart-item__img" src="assets/img/menu/' + gift.img + '.webp" alt="" width="58" height="58" loading="lazy">' +
      '<div class="cart-item__main">' +
        '<div class="cart-item__top">' +
          '<div class="cart-item__name">' + esc(gift.full) + ' <span class="gift-tag">Подарок</span></div>' +
          '<button class="cart-item__rm" type="button" data-gift-remove aria-label="Убрать подарок">' + icon('close') + '</button>' +
        '</div>' +
        '<div class="cart-item__bottom">' +
          '<span class="cart-item__gift-note">при заказе от 2 500 ₽</span>' +
          '<span class="cart-item__price cart-item__price--gift">0 ₽</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function giftBoxHtml(t) {
    var pct = Math.max(0, Math.min(100, Math.round((t.subtotal / GIFT_MIN) * 100)));
    var rem = Math.max(0, GIFT_MIN - t.subtotal);
    var gift = state.gift && GIFTS[state.gift] ? state.gift : null;

    var head = t.eligible
      ? icon('gift') + '<span>' + (gift ? '<b>Подарок выбран:</b> ' + esc(GIFTS[gift].label) : '<b>Пицца в подарок</b> доступна!') + '</span>'
      : icon('gift') + '<span>До пиццы в подарок — <b class="num">' + money(rem) + '</b></span>';

    var hint = t.eligible
      ? '<p class="gift-box__hint">' + (gift ? 'Можно поменять вкус или убрать подарок.' : 'Выберите вкус — пицца 30 см добавится в заказ за 0 ₽.') + '</p>'
      : '<p class="gift-box__hint">Пицца 30 см в подарок при заказе от 2 500 ₽ — «Пепперони» или «Маргарита».</p>';

    var opts = '';
    if (t.eligible) {
      opts = '<div class="gift-box__opts">' +
        '<button class="gift-opt" type="button" data-gift="pepperoni" aria-pressed="' + (gift === 'pepperoni') + '">Пепперони</button>' +
        '<button class="gift-opt" type="button" data-gift="margarita" aria-pressed="' + (gift === 'margarita') + '">Маргарита</button>' +
      '</div>';
    }

    return '<div class="gift-box' + (t.eligible ? ' is-ready' : '') + '">' +
      '<div class="gift-box__head">' + head + '</div>' +
      '<div class="gift-box__bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + GIFT_MIN + '" aria-valuenow="' + Math.min(t.subtotal, GIFT_MIN) + '" aria-label="Сумма до пиццы в подарок"><i style="width:' + pct + '%"></i></div>' +
      hint + opts +
    '</div>';
  }

  function renderCart() {
    if (!layer) return;
    var body = layer.querySelector('[data-cart-body]');
    var foot = layer.querySelector('[data-cart-foot]');
    var countLabel = layer.querySelector('[data-cart-count-label]');
    var t = totals();

    if (countLabel) {
      countLabel.textContent = t.count
        ? t.count + ' ' + plural(t.count, 'позиция', 'позиции', 'позиций')
        : 'Пока пусто';
    }

    if (!state.items.length) {
      body.innerHTML = '<div class="cart__empty">' +
        '<span class="cart__empty-ic">' + icon('bag') + '</span>' +
        '<h3>Корзина пока пустая</h3>' +
        '<p>Добавьте пиццу, бургер или шаурму из меню. От 2 500 ₽ — пицца в подарок.</p>' +
        '<button class="btn btn--red" type="button" data-go-menu>Перейти в меню ' + icon('arrow-right') + '</button>' +
      '</div>';
      foot.innerHTML = '';
      return;
    }

    var rows = state.items.map(itemRowHtml).join('');
    if (state.gift && GIFTS[state.gift] && t.eligible) rows += giftRowHtml(state.gift);

    body.innerHTML = giftBoxHtml(t) + '<div class="cart__items">' + rows + '</div>';

    var tgHref = telegramShareLink(buildOrderMessage(t));
    foot.innerHTML =
      '<div class="cart__total-row"><span>Итого</span><b>' + money(t.subtotal) + '</b></div>' +
      (state.gift && GIFTS[state.gift] && t.eligible
        ? '<p class="cart__gift-note">' + icon('gift') + ' Подарок: пицца «' + esc(GIFTS[state.gift].label) + '» — 0 ₽</p>'
        : '') +
      '<a class="btn btn--red btn--lg btn--block" href="' + tgHref + '" target="_blank" rel="noopener" data-checkout>' + icon('tg') + ' Отправить заказ в Telegram</a>' +
      '<p class="cart__help">Откроется Telegram с готовым сообщением — выберите чат кафе и отправьте его.<br>Или позвоните: <a href="tel:+79514477102">+7 (951) 447-71-02</a></p>';
  }

  function openCart() {
    if (!layer) return;
    lastFocus = document.activeElement;
    clearTimeout(cartCloseTimer);
    layer.hidden = false;
    document.body.classList.add('cart-open');
    document.querySelectorAll('[data-open-cart]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    // принудительный reflow, чтобы сработал переход
    void layer.offsetWidth;
    layer.classList.add('is-open');
    window.setTimeout(function () {
      if (cartEl && layer.classList.contains('is-open')) cartEl.focus({ preventScroll: true });
    }, 60);
  }

  function closeCart(returnFocus) {
    if (!layer || layer.hidden) return;
    layer.classList.remove('is-open');
    document.body.classList.remove('cart-open');
    document.querySelectorAll('[data-open-cart]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    clearTimeout(cartCloseTimer);
    cartCloseTimer = window.setTimeout(function () { layer.hidden = true; }, 360);
    if (returnFocus !== false && lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
  }

  function trapFocus(e) {
    if (e.key !== 'Tab' || !layer || layer.hidden) return;
    var focusables = cartEl.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === cartEl)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Уведомление
     ------------------------------------------------------------------------ */

  var toastEl, toastTimer = null;

  function hideToast() {
    if (!toastEl) return;
    toastEl.classList.remove('is-show');
  }

  function showToast(text, withCartButton) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.innerHTML = '<span>' + esc(text) + '</span>' +
      (withCartButton ? '<button class="toast__btn" type="button" data-toast-cart>Корзина</button>' : '');
    toastEl.classList.add('is-show');
    toastTimer = window.setTimeout(hideToast, 2600);
  }

  /* ------------------------------------------------------------------------
     Инициализация
     ------------------------------------------------------------------------ */

  function setFilter(filter) {
    var grid = document.getElementById('menuGrid');
    var pills = document.querySelectorAll('[data-filter]');
    if (!grid) return;
    for (var i = 0; i < pills.length; i++) {
      pills[i].setAttribute('aria-pressed', pills[i].getAttribute('data-filter') === filter ? 'true' : 'false');
    }
    var cats = grid.querySelectorAll('.cat');
    for (var j = 0; j < cats.length; j++) {
      cats[j].hidden = filter !== 'all' && cats[j].getAttribute('data-cat') !== filter;
    }
    grid.classList.toggle('is-filtered', filter !== 'all');
  }

  function initReveal() {
    var nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function init() {
    layer = document.getElementById('cartLayer');
    cartEl = layer ? layer.querySelector('.cart') : null;
    backdrop = layer ? layer.querySelector('.cart-layer__backdrop') : null;
    toastEl = document.querySelector('[data-toast]');

    loadState();
    totals();
    renderMenu();
    updateControls();
    updateBadges();
    renderCart();
    initReveal();

    if (document.querySelector('.hero__chip')) {
      var chip = document.querySelector('.hero__chip');
      chip.textContent = TOTAL_POSITIONS + ' ' + plural(TOTAL_POSITIONS, 'позиция', 'позиции', 'позиций') + ' в меню';
    }

    var header = document.querySelector('[data-header]');
    function onScroll() {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // фильтр меню
    var pillsEl = document.querySelector('[data-pills]');
    if (pillsEl) {
      pillsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-filter]');
        if (!btn) return;
        setFilter(btn.getAttribute('data-filter'));
      });
    }

    // клики по меню
    var gridEl = document.getElementById('menuGrid');
    if (gridEl) {
      gridEl.addEventListener('click', function (e) {
        var addBtn = e.target.closest('[data-add]');
        if (addBtn) {
          var key = addBtn.getAttribute('data-add');
          addKey(key);
          var unit = UNITS.get(key);
          if (unit) {
            showToast('Добавлено: ' + (unit.variant ? unit.full + ' — ' + unit.variantLabel : unit.full), true);
          }
          return;
        }
        var stepBtn = e.target.closest('[data-step]');
        if (stepBtn) {
          changeQty(stepBtn.getAttribute('data-key'), parseInt(stepBtn.getAttribute('data-step'), 10));
          return;
        }
        var toggle = e.target.closest('[data-toggle-sizes]');
        if (toggle) {
          var dish = toggle.closest('.dish');
          if (!dish) return;
          var isOpen = dish.classList.toggle('is-open');
          toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          toggle.setAttribute('aria-label', (isOpen ? 'Скрыть размеры: ' : 'Выбрать размер: ') + (dish.querySelector('.dish__name') ? dish.querySelector('.dish__name').textContent : ''));
        }
      });
    }

    // открыть корзину
    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open-cart]');
      if (opener) {
        e.preventDefault();
        openCart();
      }
    });

    // корзина: закрытие и действия
    if (layer) {
      layer.addEventListener('click', function (e) {
        if (e.target.closest('[data-close-cart]') || e.target === backdrop) {
          closeCart();
          return;
        }
        var goMenu = e.target.closest('[data-go-menu]');
        if (goMenu) {
          closeCart(false);
          var menuEl = document.getElementById('menu');
          window.setTimeout(function () {
            if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
          return;
        }
        var stepBtn = e.target.closest('[data-step]');
        if (stepBtn) {
          changeQty(stepBtn.getAttribute('data-key'), parseInt(stepBtn.getAttribute('data-step'), 10));
          return;
        }
        var rmBtn = e.target.closest('[data-remove]');
        if (rmBtn) {
          setQty(rmBtn.getAttribute('data-remove'), 0);
          afterChange();
          return;
        }
        var giftBtn = e.target.closest('[data-gift]');
        if (giftBtn) {
          var gift = giftBtn.getAttribute('data-gift');
          if (GIFTS[gift]) {
            state.gift = state.gift === gift ? null : gift;
            afterChange();
          }
          return;
        }
        if (e.target.closest('[data-gift-remove]')) {
          state.gift = null;
          afterChange();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && layer && !layer.hidden) {
          closeCart();
          return;
        }
        trapFocus(e);
      });
    }

    // уведомление
    if (toastEl) {
      toastEl.addEventListener('click', function (e) {
        if (e.target.closest('[data-toast-cart]')) {
          hideToast();
          openCart();
        }
      });
    }

    // при возврате к вкладке синхронизируем корзину (если поменяли в соседней вкладке)
    window.addEventListener('storage', function (e) {
      if (e.key !== STORAGE_KEY) return;
      state.items = [];
      state.gift = null;
      loadState();
      afterChange();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
