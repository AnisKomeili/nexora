
export type Property = {
  id: number
  title: string
  category: string
  location: string
  area: string
  image: string
}

export const properties: Property[] = [
  {
    id: 1,
    title: 'Modern Office Tower',
    category: 'Office Space',
    location: 'Downtown Business District',
    area: '450 m²',
    image: '/images/property-1.jpg',
  },
  {
    id: 2,
    title: 'Industrial Warehouse',
    category: 'Warehouse',
    location: 'North Industrial Zone',
    area: '1,200 m²',
    image: '/images/property-2.jpg',
  },
  {
    id: 3,
    title: 'Premium Commercial Land',
    category: 'Land Plot',
    location: 'West Development Area',
    area: '2,500 m²',
    image: '/images/property-3.jpg',
  },
  {
    id: 4,
    title: 'Contemporary Business Center',
    category: 'Office Space',
    location: 'Central Business District',
    area: '800 m²',
    image: '/images/property-4.jpg',
  },
]
