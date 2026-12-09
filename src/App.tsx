import { useState } from 'react'
import Button from './components/Button'
import { products, type Product } from './products'

const formatPrice = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' ₸'

function DeskImage({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 200 140" role="img" aria-hidden="true" className="card__img">
      <rect width="200" height="140" className="card__bg" />
      <rect x="20" y="50" width="160" height="12" rx="3" fill={color} />
      <rect x="32" y="62" width="10" height="62" rx="2" fill={color} opacity="0.8" />
      <rect x="158" y="62" width="10" height="62" rx="2" fill={color} opacity="0.8" />
      <rect x="20" y="126" width="160" height="3" fill="#000" opacity="0.08" />
    </svg>
  )
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <article className="card">
      <div className="card__media">
        <DeskImage color={product.color} />
        {product.badge && <span className="card__badge">{product.badge}</span>}
      </div>
      <div className="card__body">
        <h2 className="card__title">{product.name}</h2>
        <p className="card__desc">{product.description}</p>
        <dl className="card__specs">
          <div>
            <dt>Размер</dt>
            <dd>{product.size}</dd>
          </div>
          <div>
            <dt>Материал</dt>
            <dd>{product.material}</dd>
          </div>
        </dl>
        <div className="card__footer">
          <div className="price">
            <span className="price__now">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <s className="price__old">{formatPrice(product.oldPrice)}</s>
            )}
          </div>
          <Button onClick={onAdd}>В корзину</Button>
        </div>
      </div>
    </article>
  )
}

type Theme = 'light' | 'dark'

// Начальную тему выставляет скрипт в index.html (до отрисовки, без мерцания)
const getInitialTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'

export default function App() {
  const [cart, setCart] = useState<number[]>([])
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('theme', next)
    setTheme(next)
  }

  return (
    <>
      <header className="header">
        <span className="logo">Desky</span>
        <div className="header__actions">
          <span className="cart" aria-live="polite">
            Корзина: {cart.length}
          </span>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h1>Столы для дома и офиса</h1>
          <p>Бесплатная доставка и сборка по всему Казахстану.</p>
        </section>

        <div className="grid">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={() => setCart((c) => [...c, p.id])}
            />
          ))}
        </div>
      </main>

      <footer className="footer">© 2026 Desky — демо-магазин</footer>
    </>
  )
}
