export type Product = {
  id: number
  name: string
  description: string
  price: number
  oldPrice?: number
  size: string
  material: string
  color: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Oslo',
    description: 'Компьютерный стол в скандинавском стиле с полкой для проводов.',
    price: 77400,
    size: '120 × 60 см',
    material: 'Дуб, металл',
    color: '#d9b98a',
    badge: 'Хит',
  },
  {
    id: 2,
    name: 'Berlin Standing',
    description: 'Стол с электроприводом и регулировкой высоты 70–120 см.',
    price: 207000,
    oldPrice: 239400,
    size: '140 × 70 см',
    material: 'ЛДСП, сталь',
    color: '#3f4a5a',
    badge: '−14%',
  },
  {
    id: 3,
    name: 'Kyoto',
    description: 'Низкий журнальный стол из массива ореха для гостиной.',
    price: 112200,
    size: '90 × 50 см',
    material: 'Орех',
    color: '#7a4e2d',
  },
  {
    id: 4,
    name: 'Milan Dining',
    description: 'Обеденный стол на шестерых, столешница с закалённым стеклом.',
    price: 277200,
    size: '180 × 90 см',
    material: 'Стекло, сталь',
    color: '#9fb8c4',
    badge: 'Новинка',
  },
  {
    id: 5,
    name: 'Paris Kids',
    description: 'Детский стол-парта с наклонной столешницей и ящиком.',
    price: 58800,
    size: '100 × 55 см',
    material: 'Берёза',
    color: '#e8a5b0',
  },
]
