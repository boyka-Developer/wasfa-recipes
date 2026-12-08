const CATEGORIES = [
  { id: 'all', label: 'كل الوصفات' },
  { id: 'favor', label: 'المفضلة' },
  { id: 'breakfast', label: 'فطار' },
  { id: 'main', label: 'أكل بيتي' },
  { id: 'sweet', label: 'حلويات' },
  { id: 'fast', label: 'سريع' },
];

const RECIPES = [
  {
    id: 'koshary',
    title: 'كشري مصري',
    category: 'main',
    tag: 'أكل بيتي',
    desc: 'الأكلة اللي بتجمع الشعب كله: أرز وعدس ومكرونة وتقلية ودقة، كلهم في طبق واحد.',
    minutes: 50,
    serves: 4,
    color: '#b9673f',
    mark: 'ك',
    ingredients: [
      { qty: 300, unit: 'جم', name: 'أرز مصري' },
      { qty: 200, unit: 'جم', name: 'عدس بجبة' },
      { qty: 200, unit: 'جم', name: 'مكرونة صغيرة' },
      { qty: 150, unit: 'جم', name: 'حمص مسلوق' },
      { qty: 2, unit: 'كوب', name: 'صلصة طماطم' },
      { qty: 3, unit: 'فص', name: 'توم مفروم' },
      { qty: 2, unit: 'ملعقة', name: 'كمون' },
      { qty: 1, unit: 'كوب', name: 'بصل مقلي للوجه' },
    ],
    steps: [
      'اسلق العدس في ماء مغلي مع رشة كمون لحد ما يطرى، وصفيه.',
      'اطبخ الأرز مع العدس على نار هادية، وغطّي الحلة لحد ما يستوي.',
      'اسلق المكرونة في ماء مملح وصفّيها.',
      'اعمل الدقة: صلصة طماطم مع توم وكمون وخل وشطة، وسيبها تغلي ١٠ دقايق.',
      'رتّب الطبق: أرز وعدس، مكرونة، حمص، صلصة، وبصل مقلي على الوش.',
    ],
  },
  {
    id: 'molokhia',
    title: 'ملوخية بالدجاج',
    category: 'main',
    tag: 'أكل بيتي',
    desc: 'الملوخية المظبوطة: ريحة التقلية هي السر، ومعاها أرز أبيض ودجاج مشوي.',
    minutes: 40,
    serves: 4,
    color: '#3f4a2c',
    mark: 'م',
    ingredients: [
      { qty: 500, unit: 'جم', name: 'ملوخية مفرومة' },
      { qty: 1, unit: 'دجاجة', name: 'مقطعة أربع قطع' },
      { qty: 6, unit: 'فص', name: 'توم' },
      { qty: 1, unit: 'ملعقة', name: 'كزبرة ناشفة' },
      { qty: 2, unit: 'كوب', name: 'شوربة دجاج' },
      { qty: 2, unit: 'ملعقة', name: 'سمنة' },
    ],
    steps: [
      'اسلق الدجاج مع ورق لورا وحبهان، واحتفظ بالشوربة.',
      'سخّن الشوربة وحط الملوخية، وحرّك على نار هادية بدون ما تغلي بقوة.',
      'اعمل التقلية: سمنة وتوم مفروم وكزبرة ناشفة لحد ما التوم يبقى دهبي.',
      'اسكب التقلية على الملوخية، وغطي الحلة دقيقتين.',
      'قدّمها مع الأرز والدجاج وليمون على الجنب.',
    ],
  },
  {
    id: 'shakshuka',
    title: 'شكشوكة بالبيض',
    category: 'breakfast',
    tag: 'فطار',
    desc: 'فطار سريع في طاسة واحدة: طماطم وفلفل وبيض وكمون، جاهز في ربع ساعة.',
    minutes: 15,
    serves: 2,
    color: '#c2452f',
    mark: 'ش',
    ingredients: [
      { qty: 4, unit: 'بيضة', name: 'بيض' },
      { qty: 3, unit: 'حبة', name: 'طماطم مكعبات' },
      { qty: 1, unit: 'حبة', name: 'فلفل أخضر' },
      { qty: 1, unit: 'حبة', name: 'بصلة صغيرة' },
      { qty: 1, unit: 'ملعقة صغيرة', name: 'كمون' },
      { qty: 2, unit: 'ملعقة', name: 'زيت زيتون' },
    ],
    steps: [
      'شوّح البصل والفلفل في زيت الزيتون لحد ما يلينوا.',
      'ضيف الطماطم والكمون والملح، وسيبها ٧ دقايق على نار متوسطة.',
      'اعمل حفر صغيرة في الخليط واكسر فيها البيض.',
      'غطّي الطاسة ٣ دقايق لحد ما البياض يتماسك والصفر يفضل طري.',
      'رشّ شطة أو كزبرة خضرا وقدّمها مع عيش بلدي.',
    ],
  },
  {
    id: 'bamia',
    title: 'بامية باللحمة',
    category: 'main',
    tag: 'أكل بيتي',
    desc: 'طبيخ بيتي بطعم الصواني: بامية ولحمة في صلصة طماطم غنية.',
    minutes: 55,
    serves: 4,
    color: '#6d7a52',
    mark: 'ب',
    ingredients: [
      { qty: 500, unit: 'جم', name: 'بامية صغيرة' },
      { qty: 400, unit: 'جم', name: 'لحمة مكعبات' },
      { qty: 3, unit: 'كوب', name: 'صلصة طماطم' },
      { qty: 4, unit: 'فص', name: 'توم' },
      { qty: 1, unit: 'ملعقة', name: 'بهارات لحمة' },
      { qty: 2, unit: 'ملعقة', name: 'سمنة' },
    ],
    steps: [
      'حمّر اللحمة في السمنة لحد ما تاخد لون، وضيف التوم.',
      'ضيف الصلصة والبهارات وكوب ماء، وسيبها تنضج ٣٠ دقيقة.',
      'ضيف البامية واسيبها ١٥ دقيقة على نار هادية بدون تحريك كتير.',
      'ظبّط الملح والفلفل، وقدّمها مع أرز أبيض.',
    ],
  },
  {
    id: 'taameya',
    title: 'طعمية مقرمشة',
    category: 'breakfast',
    tag: 'فطار',
    desc: 'الطعمية اللي بتقرمش من بره وتبقى هشة من جوه — مفتاحها الفول المنقوع مش المسلوق.',
    minutes: 35,
    serves: 4,
    color: '#7b8f3a',
    mark: 'ط',
    ingredients: [
      { qty: 400, unit: 'جم', name: 'فول مدشوش منقوع' },
      { qty: 1, unit: 'حزمة', name: 'كزبرة خضرا' },
      { qty: 1, unit: 'حزمة', name: 'بقدونس' },
      { qty: 2, unit: 'حبة', name: 'بصل' },
      { qty: 4, unit: 'فص', name: 'توم' },
      { qty: 2, unit: 'ملعقة', name: 'سمسم' },
    ],
    steps: [
      'انقع الفول ليلة كاملة وصفّيه كويس.',
      'افرم الفول مع البصل والتوم والكزبرة والبقدونس في الكبة.',
      'ضيف الملح والكمون وسمسم، وحرّك الخليط كويس.',
      'شكّل أقراص واقليها في زيت غزير سخن.',
      'قدّمها مع طحينة وسلطة خضرا وعيش.',
    ],
  },
  {
    id: 'mahshi',
    title: 'محشي كرنب',
    category: 'main',
    tag: 'أكل بيتي',
    desc: 'شغلانة طويلة بس تستاهل: ورق كرنب ملفوف بخليط أرز ومفروم وطبيخ بصلصة.',
    minutes: 90,
    serves: 5,
    color: '#4a6b3f',
    mark: 'ح',
    ingredients: [
      { qty: 1, unit: 'رأس', name: 'كرنب' },
      { qty: 2, unit: 'كوب', name: 'أرز مصري' },
      { qty: 300, unit: 'جم', name: 'لحمة مفرومة' },
      { qty: 2, unit: 'كوب', name: 'صلصة طماطم' },
      { qty: 2, unit: 'ملعقة', name: 'نعناع ناشف' },
      { qty: 1, unit: 'ملعقة', name: 'شطة' },
    ],
    steps: [
      'اسلق ورق الكرنب دقيقتين لحد ما يلين، وقطّع الساق الغليظ.',
      'اخلط الأرز مع المفروم والصلصة والنعناع والبهارات.',
      'لف الورق على شكل أصابع وارتّبهم في الحلة.',
      'اسكب شوربة وصلصة فوق المحشي وضيف ورق كرنب على الوش.',
      'اطبخ على نار هادية ٤٥ دقيقة، واقلبه في طبق التقديم.',
    ],
  },
  {
    id: 'fattah',
    title: 'فتة باللحمة',
    category: 'main',
    tag: 'أكل بيتي',
    desc: 'طبق العزايم: عيش محمّص وأرز ولحمة وصوص طحينة بالخل.',
    minutes: 60,
    serves: 5,
    color: '#a15a2d',
    mark: 'ف',
    ingredients: [
      { qty: 3, unit: 'أرغفة', name: 'عيش بلدي محمّص' },
      { qty: 2, unit: 'كوب', name: 'أرز' },
      { qty: 600, unit: 'جم', name: 'لحمة مسلوقة' },
      { qty: 1, unit: 'كوب', name: 'طحينة' },
      { qty: 2, unit: 'ملعقة', name: 'خل' },
      { qty: 4, unit: 'فص', name: 'توم' },
    ],
    steps: [
      'حمّص العيش في الفرن لحد ما يبقى مقرمش.',
      'اسلق اللحمة واحتفظ بالشوربة، واطبخ الأرز فيها.',
      'اخلط الطحينة مع الخل والتوم والماء لحد ما تبقى سائلة.',
      'رتّب الطبق: عيش، أرز، لحمة، وصوص طحينة على كل طبقة.',
      'رشّ صنوبر أو بقدونس على الوش وقدّمها سخنة.',
    ],
  },
  {
    id: 'mesa2a3a',
    title: 'مسقعة بالباذنجان',
    category: 'main',
    tag: 'أكل بيتي',
    desc: 'باذنجان مقلي في صلصة طماطم مع فلفل وعدس، طبق نباتي بيشبع.',
    minutes: 45,
    serves: 4,
    color: '#6a3f63',
    mark: 'س',
    ingredients: [
      { qty: 3, unit: 'حبة', name: 'باذنجان رومي' },
      { qty: 2, unit: 'حبة', name: 'فلفل ألوان' },
      { qty: 1, unit: 'كوب', name: 'عدس مسلوق' },
      { qty: 3, unit: 'كوب', name: 'صلصة طماطم' },
      { qty: 1, unit: 'ملعقة', name: 'بهارات مسقعة' },
    ],
    steps: [
      'قطّع الباذنجان حلقات ورشّ عليه ملح وسيبه ١٠ دقايق.',
      'اقلي الباذنجان لحد ما ياخد لون، وصفّيه على ورق مطبخ.',
      'شوّح الفلفل، وضيف الصلصة والبهارات والعدس.',
      'رتّب الباذنجان في صينية واسكب الصلصة فوقه.',
      'ادخلها الفرن ٢٠ دقيقة على ١٨٠ درجة.',
    ],
  },
  {
    id: 'basbousa',
    title: 'بسبوسة بالسمنة',
    category: 'sweet',
    tag: 'حلويات',
    desc: 'بسبوسة طرية بسيرب ليمون، مضمونة في كل بيت مصري.',
    minutes: 40,
    serves: 8,
    color: '#c99a3f',
    mark: 'ب',
    ingredients: [
      { qty: 2, unit: 'كوب', name: 'سميد' },
      { qty: 1, unit: 'كوب', name: 'زبادي' },
      { qty: 1, unit: 'كوب', name: 'سكر' },
      { qty: 150, unit: 'جم', name: 'سمنة سايحة' },
      { qty: 1, unit: 'ملعقة صغيرة', name: 'بيكنج بودر' },
      { qty: 1, unit: 'كوب', name: 'سيرب' },
    ],
    steps: [
      'اخلط السميد والزبادي والسكر والسمنة والبيكنج بودر.',
      'سيب الخليط يستريح ١٠ دقايق عشان السميد يشرب.',
      'افرده في صينية مدهونة وقطّعه مربعات.',
      'ادخلها فرن ١٨٠ درجة لمدة ٢٥ دقيقة لحد ما الوش يبقى دهبي.',
      'اسكب السيرب البارد على البسبوسة السخنة وسيبها تتشرب.',
    ],
  },
  {
    id: 'omali',
    title: 'أم علي',
    category: 'sweet',
    tag: 'حلويات',
    desc: 'حلوى بالمكسرات والحليب والقشطة، طالعة من الفرن وهي بتغلي.',
    minutes: 35,
    serves: 6,
    color: '#a9773f',
    mark: 'أ',
    ingredients: [
      { qty: 6, unit: 'قطع', name: 'عجينة بف باستري مخبوزة' },
      { qty: 1, unit: 'لتر', name: 'حليب' },
      { qty: 150, unit: 'جم', name: 'قشطة' },
      { qty: 1, unit: 'كوب', name: 'مكسرات مفرومة' },
      { qty: 3, unit: 'ملعقة', name: 'سكر' },
    ],
    steps: [
      'فتّت العجينة المخبوزة في صينية بايركس.',
      'اسكب الحليب السخن المحلّى بالسكر فوقها.',
      'ضيف المكسرات والقشطة على الوش.',
      'ادخلها فرن ٢٠٠ درجة لمدة ١٥ دقيقة لحد ما الوش يحمر.',
      'قدّمها سخنة بالكراميل لو حبيت.',
    ],
  },
  {
    id: 'hummus',
    title: 'حمص بالطحينة',
    category: 'fast',
    tag: 'سريع',
    desc: 'حمص كريمي في ١٠ دقايق بالخلاط، مثالي مع العيش والخيار.',
    minutes: 10,
    serves: 4,
    color: '#b79a5a',
    mark: 'ح',
    ingredients: [
      { qty: 2, unit: 'كوب', name: 'حمص مسلوق' },
      { qty: 3, unit: 'ملعقة', name: 'طحينة' },
      { qty: 1, unit: 'حبة', name: 'ليمون معصور' },
      { qty: 1, unit: 'فص', name: 'توم' },
      { qty: 3, unit: 'ملعقة', name: 'زيت زيتون' },
    ],
    steps: [
      'اخلط الحمص مع الطحينة والليمون والتوم في الكبة.',
      'ضيف ماء مثلج بالتدريج لحد ما يبقى ناعم وكريمي.',
      'ظبّط الملح، وسكبه في طبق واسع.',
      'اعمل حفرة في النص وحط زيت زيتون وبابريكا.',
    ],
  },
  {
    id: 'salata',
    title: 'سلطة بلدي بالطحينة',
    category: 'fast',
    tag: 'سريع',
    desc: 'سلطة بتخلص في ٧ دقايق: طماطم وخيار وبصل وصوص طحينة بليمون.',
    minutes: 7,
    serves: 3,
    color: '#4f8a4f',
    mark: 'س',
    ingredients: [
      { qty: 3, unit: 'حبة', name: 'طماطم' },
      { qty: 2, unit: 'حبة', name: 'خيار' },
      { qty: 1, unit: 'حبة', name: 'بصلة صغيرة' },
      { qty: 2, unit: 'ملعقة', name: 'طحينة' },
      { qty: 1, unit: 'حبة', name: 'ليمون' },
    ],
    steps: [
      'قطّع الطماطم والخيار والبصل مكعبات صغيرة.',
      'اخلط الطحينة مع الليمون وقليل من الماء والملح.',
      'اسكب الصوص على الخضار وقلّب.',
      'قدّمها فوراً مع العيش.',
    ],
  },
];

const state = { category: 'all', query: '', favorites: new Set(), openId: null, servings: null };

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem('wasfa.v1') || '{}');
    if (Array.isArray(saved.favorites)) state.favorites = new Set(saved.favorites);
  } catch (e) { /* ignore */ }
}

function save() {
  try { localStorage.setItem('wasfa.v1', JSON.stringify({ favorites: [...state.favorites] })); } catch (e) { /* ignore */ }
}

function matches(recipe) {
  if (state.category === 'favor' && !state.favorites.has(recipe.id)) return false;
  if (state.category !== 'all' && state.category !== 'favor' && recipe.category !== state.category) return false;
  const q = state.query.trim();
  if (!q) return true;
  const haystack = [recipe.title, recipe.desc, recipe.tag, ...recipe.ingredients.map((i) => i.name)].join(' ').toLowerCase();
  return haystack.includes(q.toLowerCase());
}

function renderFilters() {
  const nav = document.getElementById('filters');
  nav.innerHTML = CATEGORIES.map((c) => {
    const label = c.id === 'favor' ? `${c.label} (${state.favorites.size})` : c.label;
    return `<button class="filter ${state.category === c.id ? 'is-active' : ''}" data-id="${c.id}" type="button">${label}</button>`;
  }).join('');
}

function renderGrid() {
  const grid = document.getElementById('grid');
  const list = RECIPES.filter(matches);
  document.getElementById('empty').hidden = list.length > 0;
  document.getElementById('count').textContent = `${list.length} وصفة`;
  grid.innerHTML = list.map((r) => `
    <article class="card" data-id="${r.id}" tabindex="0">
      <button class="card__fav ${state.favorites.has(r.id) ? 'is-on' : ''}" data-fav="${r.id}" type="button" aria-label="أضف ${r.title} للمفضلة">♥</button>
      <div class="card__art" style="background:${r.color}">${r.mark}</div>
      <div class="card__body">
        <span class="card__kicker">${r.tag}</span>
        <h2 class="card__title">${r.title}</h2>
        <p class="card__desc">${r.desc}</p>
        <div class="card__meta">
          <span>${r.minutes} دقيقة</span>
          <span>${r.serves} أفراد</span>
          <span>${r.ingredients.length} مكوّن</span>
        </div>
      </div>
    </article>`).join('');
}

function scaleQty(qty, base, current) {
  const value = (qty * current) / base;
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? rounded : rounded.toFixed(1);
}

function openSheet(id) {
  const recipe = RECIPES.find((r) => r.id === id);
  if (!recipe) return;
  state.openId = id;
  state.servings = recipe.serves;
  const panel = document.getElementById('sheetPanel');
  panel.innerHTML = `
    <div class="sheet__head">
      <div>
        <span class="sheet__kicker">${recipe.tag} · ${recipe.minutes} دقيقة</span>
        <h3 class="sheet__title" id="sheetTitle">${recipe.title}</h3>
      </div>
      <button class="sheet__close" id="sheetClose" type="button" aria-label="اقفل">✕</button>
    </div>
    <p class="sheet__desc">${recipe.desc}</p>
    <div class="servings">
      <button type="button" id="minus" aria-label="قلل عدد الأفراد">−</button>
      <span class="servings__value" id="servingsValue">${recipe.serves} أفراد</span>
      <button type="button" id="plus" aria-label="زود عدد الأفراد">+</button>
    </div>
    <h4>المقادير</h4>
    <ul class="ingredients" id="ingredients"></ul>
    <h4>الخطوات</h4>
    <ol class="steps">${recipe.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
  document.getElementById('sheet').classList.add('is-open');
  document.getElementById('sheet').setAttribute('aria-hidden', 'false');
  renderIngredients(recipe);
}

function renderIngredients(recipe) {
  const box = document.getElementById('ingredients');
  box.innerHTML = recipe.ingredients.map((ing) => `
    <li><span>${ing.name}</span><span class="qty">${scaleQty(ing.qty, recipe.serves, state.servings)} ${ing.unit}</span></li>`).join('');
  document.getElementById('servingsValue').textContent = `${state.servings} أفراد`;
}

function closeSheet() {
  document.getElementById('sheet').classList.remove('is-open');
  document.getElementById('sheet').setAttribute('aria-hidden', 'true');
  state.openId = null;
}

function bind() {
  document.getElementById('filters').addEventListener('click', (event) => {
    const button = event.target.closest('.filter');
    if (!button) return;
    state.category = button.dataset.id;
    renderFilters();
    renderGrid();
  });

  document.getElementById('search').addEventListener('input', (event) => {
    state.query = event.target.value;
    renderGrid();
  });

  document.getElementById('grid').addEventListener('click', (event) => {
    const fav = event.target.closest('[data-fav]');
    if (fav) {
      const id = fav.dataset.fav;
      if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      save();
      renderFilters();
      renderGrid();
      return;
    }
    const card = event.target.closest('.card');
    if (card) openSheet(card.dataset.id);
  });

  document.getElementById('grid').addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const card = event.target.closest('.card');
    if (card) openSheet(card.dataset.id);
  });

  document.getElementById('sheet').addEventListener('click', (event) => {
    if (event.target.id === 'sheet' || event.target.id === 'sheetClose') closeSheet();
    const recipe = RECIPES.find((r) => r.id === state.openId);
    if (!recipe) return;
    if (event.target.id === 'plus') {
      state.servings = Math.min(20, state.servings + 1);
      renderIngredients(recipe);
    }
    if (event.target.id === 'minus') {
      state.servings = Math.max(1, state.servings - 1);
      renderIngredients(recipe);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.openId) closeSheet();
  });
}

load();
renderFilters();
renderGrid();
bind();
