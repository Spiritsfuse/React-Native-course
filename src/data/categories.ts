export type Category = {
  id: string;
  name: string;
  image: string;
};

const photo = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?w=400&h=400&fit=crop`;

// Local mock data for the campus store shelves.
export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: photo('1456735190827-d1262f71b8a3'),
  },
  {
    id: 'snacks',
    name: 'Snacks & Drinks',
    image: photo('1599490659213-e2b9527bd087'),
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: photo('1612198188060-c7c2a3b66eae'),
  },
  {
    id: 'bottles',
    name: 'Bottles & Mugs',
    image: photo('1602143407151-7111542de6e8'),
  },
  {
    id: 'room',
    name: 'Room Essentials',
    image: photo('1522771739844-6a9f6d5f14af'),
  },
  {
    id: 'merch',
    name: 'Campus Merch',
    image: photo('1556821840-3a63f95609a7'),
  },
];
