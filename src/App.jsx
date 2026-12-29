import { useState } from 'react'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { cats, products } from './data.js'

const navItems = [
  { to: '/', key: 'home' },
  { to: '/products', key: 'products' },
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
]

const normalizeImageUrl = (value) => {
  if (!value) return ''

  const url = String(value).trim()

  if (!url || url.startsWith('/') || url.startsWith('data:')) {
    return url
  }

  if (url.includes('dropbox.com')) {
    return url
      .replace(/^https?:\/\/(?:www\.)?dropbox\.com\//i, 'https://dl.dropboxusercontent.com/')
      .replace(/\?dl=\d+/i, '')
      .replace(/\?raw=\d+/i, '')
  }

  return url
}

const isPdfDocument = (value) => /\.pdf(?:$|[?#])/i.test(String(value || ''))

const copy = {
  ru: {
    nav: { home: 'Главная', products: 'Каталог', about: 'О нас', contact: 'Контакты' },
    header: { login: 'Войти', cart: 'Корзина' },
    home: {
      badge: 'Фармацевтическое агентство • производство • дистрибуция',
      title: 'Наука для здоровья и благополучия',
      text: 'Мы производим и поставляем современные, проверенные и клинически обоснованные товары для здоровья и ежедневного благополучия.',
      catalog: 'Смотреть каталог',
      about: 'О нас',
      stats: ['120k+', '18+', '99%'],
      labels: ['клиентов', 'брендов', 'качества'],
      popular: 'Популярные товары',
      all: 'Все →',
      categories: 'Категории каталога',
      subscribe: 'Получите 10% на первый заказ',
      email: 'Ваш e-mail',
      button: 'Подписаться',
      footer: 'Премиальные решения для здоровья и уверенности в каждом дне.',
    },
    products: {
      title: 'Коллекция здоровья и благополучия',
      search: 'Поиск товаров...',
      filter: 'Все',
      empty: 'Ничего не найдено.',
      catalog: 'Каталог',
    },
    about: {
      title: 'HAFNA Healthcare — забота о здоровье и омоложении',
      intro: 'HAFNA Healthcare — бренд биологически активных добавок и средств для здоровья и омоложения в Узбекистане.',
      relation: 'Бренд связан с ANFA PHARMACEUTICALS, компанией на фармацевтическом рынке Узбекистана с 2013 года.',
      items: ['HAFNA Healthcare', 'ANFA PHARMACEUTICALS', 'С 2013 года'],
      labels: ['Бренд БАД и средств для здоровья', 'СМИ и фармацевтическая компания', 'Опыт работы на рынке'],
    },
    contact: {
      title: 'Связаться с HAFNA Healthcare',
      company: 'ANFA PHARMACEUTICALS',
      phone: 'Телефон',
      email: 'Email',
      address: 'Адрес',
      name: 'Имя',
      message: 'Сообщение',
      send: 'Отправить',
      description: 'Свяжитесь с нами по вопросам каталога, сотрудничества, оптовых поставок и доступности продукции.',
    },
    detail: {
      back: 'Назад',
      benefits: 'Преимущества',
      ingredients: 'Ингредиенты',
      dosage: 'Дозировка',
      usage: 'Применение',
      documentation: 'Документация',
      other: 'Другие товары',
      add: 'В корзину',
      notFound: 'Товар не найден',
      catalog: 'Вернуться в каталог',
    },
  },
  uz: {
    nav: { home: 'Bosh sahifa', products: 'Mahsulotlar', about: 'Biz haqimizda', contact: 'Kontakt' },
    header: { login: 'Kirish', cart: 'Savat' },
    home: {
      badge: 'Farmatsevtika agentligi • ishlab chiqarish • tarqatish',
      title: 'Sog‘liq va farovonlik uchun ilm',
      text: 'Biz zamonaviy, ishonchli va klinik jihatdan asoslangan sog‘liq mahsulotlarini ishlab chiqaramiz va yetkazib beramiz.',
      catalog: 'Katalogni ko‘rish',
      about: 'Biz haqimizda',
      stats: ['120k+', '18+', '99%'],
      labels: ['mijoz', 'brend', 'sifat'],
      popular: 'Mashhur mahsulotlar',
      all: 'Hammasi →',
      categories: 'Katalog toifalari',
      subscribe: 'Birinchi buyurtmada 10% chegirma',
      email: 'Sizning e-mail',
      button: 'Obuna bo‘lish',
      footer: 'Kundalik farovonlik va ishonch uchun premium sog‘liq yechimlari.',
    },
    products: {
      title: 'Sog‘liq va farovonlik to‘plami',
      search: 'Mahsulot qidirish...',
      filter: 'Barchasi',
      empty: 'Hech narsa topilmadi.',
      catalog: 'Katalog',
    },
    about: {
      title: 'HAFNA Healthcare — sog‘liq va qarishni to‘xtatish uchun g’amxo‘rlik',
      intro: 'HAFNA Healthcare — O‘zbekistonda sog‘liq va qarishni yengillash vositalari hamda biologik faol qo‘shimchalar brendi.',
      relation: 'Bu brend 2013 yildan O‘zbekiston farmatsevtika bozorida faoliyat yuritayotgan ANFA PHARMACEUTICALS bilan bog‘liq.',
      items: ['HAFNA Healthcare', 'ANFA PHARMACEUTICALS', '2013 yildan'],
      labels: ['Biologik faol qo‘shimchalar va sog‘liq vositalari brendi', 'Farmatsevtika kompaniyasi', 'Bozordagi tajriba'],
    },
    contact: {
      title: 'HAFNA Healthcare bilan bog‘laning',
      company: 'ANFA PHARMACEUTICALS',
      phone: 'Telefon',
      email: 'Email',
      address: 'Manzil',
      name: 'Ism',
      message: 'Xabar',
      send: 'Yuborish',
      description: 'Katalog, hamkorlik, ulgurji yetkazib berish va mahsulot mavjudligi bo‘yicha biz bilan bog‘laning.',
    },
    detail: {
      back: 'Orqaga',
      benefits: 'Foydalar',
      ingredients: 'Tarkib',
      dosage: 'Dozasi',
      usage: 'Qo‘llash',
      documentation: 'Hujjatlar',
      other: 'Boshqa mahsulotlar',
      add: 'Savatga',
      notFound: 'Mahsulot topilmadi',
      catalog: 'Katalogga qaytish',
    },
  },
}

function SiteHeader({ lang, setLang }) {
  const texts = copy[lang].nav
  const [open, setOpen] = useState(false)

  return (
    <header className="mx-auto max-w-[1280px] px-4 pt-5">
      <div className="rounded-[28px] border border-slate-200 bg-white/80 px-4 py-3 shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/images/product/logo_hafna.png" alt="Логотип HAFNA" className="h-10 w-auto object-contain sm:h-12" />
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] transition ${
                    isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                {texts[item.key]}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
              {['ru', 'uz'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${
                    lang === code ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
              {['ru', 'uz'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] ${
                    lang === code ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label={lang === 'ru' ? 'Открыть меню' : 'Menyuni ochish'}
              onClick={() => setOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="mt-3 border-t border-slate-200 pt-3 lg:hidden">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-full px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-[0.1em] transition ${
                      isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  {texts[item.key]}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

function Footer({ lang }) {
  const footerText = lang === 'ru'
    ? 'Биологически активные добавки и средства для здоровья и омоложения от HAFNA Healthcare.'
    : 'HAFNA Healthcare ning sog‘liq va qarishni yengillash vositalari hamda biologik faol qo‘shimchalari.'

  const links = [
    { title: copy[lang].nav.products, items: lang === 'ru' ? ['Витамины', 'Иммунитет', 'Женское здоровье'] : ['Vitaminlar', 'Immunitet', 'Ayollar salomatligi'] },
    { title: copy[lang].nav.about, items: lang === 'ru' ? ['О компании', 'Качество', 'Партнёры'] : ['Kompaniya haqida', 'Sifat', 'Hamkorlar'] },
    { title: copy[lang].nav.contact, items: lang === 'ru' ? ['Телефон', 'Электронная почта', 'Сайт'] : ['Telefon', 'Elektron pochta', 'Veb-sayt'] },
  ]

  return (
    <footer className="mx-auto mt-12 max-w-[1280px] border-t border-slate-200 px-4 pb-8 pt-8">
      <div className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-1">
          <img src="/images/product/logo_hafna.png" alt="Логотип HAFNA" className="h-12 w-auto object-contain" />
          <p className="mt-4 max-w-[220px] text-sm leading-6 text-slate-500">
            {footerText}
          </p>
        </div>

        {links.map((group) => (
          <div key={group.title}>
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-800">{group.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-500">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-800">Contact</h3>
          <div className="mt-4 space-y-2 text-sm text-slate-500">
            <p>+998 99 555 55 33</p>
            <p>info@hafna.uz</p>
            <p>www.hafna.uz</p>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500">© 2024 HAFNA Wellness. All rights reserved.</div>
    </footer>
  )
}

function ProductImage({ src, alt, className = '' }) {
  const [ok, setOk] = useState(true)
  const finalSrc = normalizeImageUrl(src)

  return (
    <div className={`product-image overflow-hidden rounded-[18px] ${className}`}>
      {ok ? (
        <img src={finalSrc} alt={alt} onError={() => setOk(false)} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-slate-100 text-xs font-semibold text-slate-600">
          {alt}
        </div>
      )}
    </div>
  )
}

function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white p-3 shadow-[0_16px_32px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:shadow-[0_22px_40px_rgba(15,23,42,0.08)]">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative h-[220px] overflow-hidden rounded-[18px] bg-slate-100">
          <ProductImage src={normalizeImageUrl(product.image || product.gallery?.[0])} alt={product.name} className="h-full w-full" />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-slate-700 shadow-sm">
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-bold text-slate-800">{product.name}</h3>
          <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-slate-500">{product.cat}</p>
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100" aria-label={`${product.name} qo‘shish`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <path d="M3 4h3l2.5 11h9L20 7H7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="18" r="1.2" fill="currentColor" stroke="none" />
            <circle cx="17" cy="18" r="1.2" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </div>
    </article>
  )
}

function HomePage({ lang, setLang }) {
  const featured = products.slice(0, 8)
  const text = copy[lang].home

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-5">
      <SiteHeader lang={lang} setLang={setLang} />

      <main className="mt-8">
        <section className="overflow-hidden rounded-[32px] border border-slate-200/80 bg-[#edf2f5] p-5 shadow-[0_22px_50px_rgba(15,23,42,0.08)] md:p-7">
          <div className="grid items-center gap-8 lg:grid-cols-[1.06fr_0.94fr]">
            <div className="space-y-5">
              <div className="inline-flex rounded-full border border-slate-300/80 bg-white/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-600">
                {text.badge}
              </div>

              <h1 className="max-w-[520px] text-4xl font-black uppercase leading-[0.9] tracking-[-0.08em] text-slate-900 md:text-6xl">
                {text.title}
              </h1>

              <p className="max-w-[430px] text-sm leading-6 text-slate-600 md:text-base">
                {text.text}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link to="/products" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-slate-900/15">
                  {text.catalog}
                </Link>
                <Link to="/about" className="rounded-full border border-slate-300 bg-white/75 px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-slate-700">
                  {text.about}
                </Link>
              </div>

              <div className="mt-4 grid max-w-[520px] gap-3 sm:grid-cols-3">
                {text.stats.map((value, index) => (
                  <div key={value + index} className="rounded-[18px] border border-slate-200 bg-white/80 p-4 shadow-sm">
                    <div className="text-2xl font-black text-slate-900">{value}</div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.12em] text-slate-500">{text.labels[index]}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative h-[420px] overflow-hidden rounded-[28px] border border-slate-200 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_30%),linear-gradient(135deg,#eff6ff,#edf2f7)] shadow-[0_24px_60px_rgba(15,23,42,0.1)]">
                <img src="/images/product/fortesango.jpg" alt="Товар" className="h-full w-full object-cover opacity-95" />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between gap-3 px-1">
            <h2 className="text-3xl font-black uppercase tracking-[-0.06em] text-slate-900">{text.popular}</h2>
            <Link to="/products" className="text-sm font-bold uppercase tracking-[0.12em] text-slate-600">
              {text.all}
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5 px-1">
            <h2 className="text-3xl font-black uppercase tracking-[-0.06em] text-slate-900">{text.categories}</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {cats.map(([label, color, bg, emoji]) => (
              <Link key={label} to="/products" className="flex items-center justify-between rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_12px_24px_rgba(15,23,42,0.04)] transition hover:-translate-y-1" style={{ background: bg }}>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg shadow-sm" style={{ color }}>{emoji}</span>
                  <span className="text-base font-bold text-slate-800">{label}</span>
                </div>
                <span className="text-slate-700">→</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-[28px] border border-slate-200 bg-[#f3f3f1] p-4 shadow-[0_12px_28px_rgba(15,23,42,0.04)] md:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow-sm">✉</div>
              <p className="text-sm font-medium text-slate-700 md:text-base">{text.subscribe}</p>
            </div>

            <div className="flex w-full max-w-[500px] flex-col gap-3 sm:flex-row">
              <input className="flex-1 rounded-full border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-slate-700" placeholder={text.email} />
              <button className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white">{text.button}</button>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  )
}

function ProductsPage({ lang, setLang }) {
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState('All')
  const text = copy[lang].products

  const filterTags = ['All',]

  const visible = products.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(query.toLowerCase()) || item.cat.toLowerCase().includes(query.toLowerCase())

    const matchesCat =
      activeTag === 'All' || item.cat.toLowerCase() === activeTag.toLowerCase() || item.cat.toLowerCase().includes(activeTag.toLowerCase())

    return matchesSearch && matchesCat
  })

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-10 pt-5">
      <SiteHeader lang={lang} setLang={setLang} />

      <div className="mt-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{text.catalog}</p>
            <h1 className="mt-2 text-3xl font-black uppercase tracking-[-0.07em] text-slate-900">{text.title}</h1>
          </div>

          <div className="flex w-full max-w-md items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-slate-500">
              <circle cx="11" cy="11" r="6" />
              <path d="m16 16 5 5" strokeLinecap="round" />
            </svg>
            <input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full border-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400" placeholder={text.search} />
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {filterTags.map((tag) => {
            const isActive = activeTag === tag

            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={`
                  flex h-[62px] items-center justify-center rounded-full border px-7 text-[12px] font-black uppercase tracking-[0.12em] transition-all duration-200
                  ${isActive ? 'border-slate-900 bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'}
                `}
              >
                {tag}
              </button>
            )
          })}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {!visible.length && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white/80 p-10 text-center text-slate-500">{text.empty}</div>
        )}
      </div>

      <Footer lang={lang} />
    </div>
  )
}

function AboutPage({ lang, setLang }) {
  const text = copy[lang].about

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-10 pt-5">
      <SiteHeader lang={lang} setLang={setLang} />

      <div className="mx-auto mt-8 max-w-[1100px] rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_16px_32px_rgba(15,23,42,0.03)]">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{copy[lang].nav.about}</p>
        <h1 className="mt-4 text-4xl font-black uppercase tracking-[-0.08em] text-slate-900">{text.title}</h1>
        <div className="mt-5 max-w-[760px] space-y-3 text-base leading-7 text-slate-600">
          <p>{text.intro}</p>
          <p>{text.relation}</p>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {text.items.map((item, idx) => (
            <div key={item} className="rounded-[22px] bg-slate-50 p-5">
              <div className="text-xl font-black text-slate-900">{item}</div>
              <div className="mt-2 text-sm leading-6 text-slate-500">{text.labels[idx]}</div>
            </div>
          ))}
        </div>
      </div>

      <Footer lang={lang} />
    </div>
  )
}

function ContactPage({ lang, setLang }) {
  const text = copy[lang].contact

  const contacts = [
    { label: text.phone, value: '+998 99 555 55 33', href: 'tel:+998954765050' },
    { label: text.email, value: 'info@hafna.uz', href: 'mailto:info@hafna.uz' },
    { label: 'Web.', value: 'www.hafna.uz', href: 'https://www.hafna.uz' },
  ]

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-10 pt-5">
      <SiteHeader lang={lang} setLang={setLang} />

      <div className="mx-auto mt-8 max-w-[1100px] grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_18px_38px_rgba(15,23,42,0.04)] md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{copy[lang].nav.contact}</p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-[-0.08em] text-slate-900">{text.title}</h1>
          <p className="mt-4 text-sm font-semibold text-slate-700">{text.company}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {contacts.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-1 hover:bg-slate-100"
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">{item.label}</div>
                <div className="mt-3 text-sm font-semibold text-slate-800 break-words">{item.value}</div>
              </a>
            ))}
          </div>

          <div className="mt-8 rounded-[28px] border border-slate-200 bg-[#f7f7f4] p-5">
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {text.description}
            </p>
          </div>
        </div>

        <form className="rounded-[32px] border border-slate-200 bg-slate-50 p-6 shadow-[0_18px_38px_rgba(15,23,42,0.04)] md:p-8">
          <div className="mb-5 text-sm font-bold uppercase tracking-[0.12em] text-slate-700">{text.send}</div>
          <div className="space-y-4">
            <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400" placeholder={text.name} />
            <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400" placeholder={text.email} />
            <textarea className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400" rows="5" placeholder={text.message} />
            <button className="w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white">{text.send}</button>
          </div>
        </form>
      </div>

      <Footer lang={lang} />
    </div>
  )
}

function ProductDetailPage({ lang, setLang }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))
  const text = copy[lang].detail
  const mainImage = product?.image || product?.gallery?.[0]
  const [docOpen, setDocOpen] = useState(false)
  const [zoom, setZoom] = useState(1)

  if (!product) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 pb-10 pt-5">
        <SiteHeader lang={lang} setLang={setLang} />
        <div className="mx-auto mt-8 max-w-[1100px] px-4 py-10 text-center">
          <h2 className="text-2xl font-black uppercase tracking-[-0.06em] text-slate-900">{text.notFound}</h2>
          <Link to="/products" className="mt-4 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white">
            {text.catalog}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-10 pt-5">
      <SiteHeader lang={lang} setLang={setLang} />

      <div className="mx-auto mt-8 max-w-[1200px] px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/products" className="text-sm font-bold uppercase tracking-[0.14em] text-slate-600">← {text.back}</Link>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-700">
            {product.badge || (lang === 'ru' ? 'Новый' : 'Yangi')}
          </span>
        </div>

        <div className="grid gap-8 rounded-[32px] border border-slate-200 bg-white p-5 shadow-[0_16px_30px_rgba(15,23,42,0.04)] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-slate-100">
              <img src={normalizeImageUrl(mainImage)} alt={product.name} className="h-[500px] w-full object-cover" />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{product.cat}</p>
            <h1 className="mt-3 text-4xl font-black uppercase tracking-[-0.07em] text-slate-900">{product.name}</h1>
            <p className="mt-4 text-base leading-7 text-slate-600">{product.description}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-slate-700">{text.other}</Link>
            </div>

            <div className="mt-8 space-y-4 rounded-[24px] bg-slate-50 p-5">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{text.benefits}</div>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {product.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-slate-900" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_12px_26px_rgba(15,23,42,0.03)]">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{text.ingredients}</div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">{product.ingredients.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_12px_26px_rgba(15,23,42,0.03)]">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{text.dosage}</div>
            <p className="mt-3 text-sm text-slate-600">{product.dosage}</p>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_12px_26px_rgba(15,23,42,0.03)]">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{text.usage}</div>
            <p className="mt-3 text-sm text-slate-600">{product.who}</p>
          </div>
        </div>

        {product.doc && (
          <div className="mt-8 rounded-[28px] border border-slate-200 bg-slate-50 p-4 shadow-[0_12px_26px_rgba(15,23,42,0.03)]">
            <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-center">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{text.documentation}</div>
                <h2 className="mt-3 text-2xl font-black uppercase tracking-[-0.06em] text-slate-900">{lang === 'ru' ? 'Об продукте' : 'Mahsulot haqida'}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{lang === 'ru' ? 'Подробная инструкция и состав представлены в официальной документации продукта.' : 'Batafsil yo‘riqnoma va tarkib mahsulotning rasmiy hujjatida keltirilgan.'}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setZoom(1)
                  setDocOpen(true)
                }}
                className="overflow-hidden rounded-[20px] border border-slate-200 bg-white text-left"
              >
                {isPdfDocument(product.doc) ? (
                  <object
                    data={`${normalizeImageUrl(product.doc)}#toolbar=0&navpanes=0&scrollbar=0`}
                    type="application/pdf"
                    aria-label={`${product.name} hujjati`}
                    className="pointer-events-none h-[260px] w-full bg-white"
                  />
                ) : (
                  <img src={normalizeImageUrl(product.doc)} alt={`${product.name} documentation`} className="h-[260px] w-full object-cover transition hover:scale-[1.02]" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {docOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
              <div className="text-sm font-bold uppercase tracking-[0.14em] text-slate-700">{text.documentation}</div>
              <div className="flex items-center gap-2">
                {!isPdfDocument(product.doc) && <>
                  <button type="button" onClick={() => setZoom((value) => Math.max(1, Number((value - 0.3).toFixed(1))))} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-lg text-slate-700">−</button>
                  <button type="button" onClick={() => setZoom((value) => Number((value + 0.3).toFixed(1)))} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-lg text-slate-700">＋</button>
                </>}
                <button type="button" onClick={() => setDocOpen(false)} className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white">{lang === 'ru' ? 'Закрыть' : 'Yopish'}</button>
              </div>
            </div>

            <div className="flex max-h-[82vh] items-center justify-center overflow-auto bg-slate-100 p-4">
              {isPdfDocument(product.doc) ? (
                <object data={`${normalizeImageUrl(product.doc)}#toolbar=1&navpanes=0`} type="application/pdf" title={`${product.name} documentation`} className="h-[78vh] w-full rounded-[16px] bg-white">
                  <a href={normalizeImageUrl(product.doc)} target="_blank" rel="noreferrer" className="flex h-full items-center justify-center text-sm font-bold text-blue-700 underline">{lang === 'ru' ? 'Открыть документацию' : 'Hujjatni ochish'}</a>
                </object>
              ) : (
                <img
                  src={normalizeImageUrl(product.doc)}
                  alt={`${product.name} documentation`}
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                  className="max-h-[74vh] w-auto max-w-full rounded-[16px] object-contain transition-transform duration-200"
                />
              )}
            </div>
          </div>
        </div>
      )}

      <Footer lang={lang} />
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState('ru')
  const [cart] = useState(2)

  return (
    <div className="min-h-screen bg-[#f5f3ed] text-slate-900">
      <Routes>
        <Route path="/" element={<HomePage lang={lang} setLang={setLang} cart={cart} />} />
        <Route path="/products" element={<ProductsPage lang={lang} setLang={setLang} />} />
        <Route path="/about" element={<AboutPage lang={lang} setLang={setLang} />} />
        <Route path="/contact" element={<ContactPage lang={lang} setLang={setLang} />} />
        <Route path="/product/:id" element={<ProductDetailPage lang={lang} setLang={setLang} />} />
      </Routes>
    </div>
  )
}
