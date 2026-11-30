export type Product = {
  id: string;
  categoryId: string; // must match a Category.id from categories.ts
  name: string;
  price: number; // rupees, stored as a number; the UI adds the ₹ sign
  quantity: string; // pack size shown to the student
  image: string;
};

const photo = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?w=400&h=400&fit=crop`;

export const products: Product[] = [
  // Stationery
  {
    id: 'p-101',
    categoryId: 'stationery',
    name: 'Spiral Ruled Notebook, A4, 200 Pages',
    price: 85,
    quantity: '1 notebook',
    image: photo('1531346878377-a5be20888e57'),
  },
  {
    id: 'p-102',
    categoryId: 'stationery',
    name: 'Exam Kit: Gel Pens and Highlighters',
    price: 149,
    quantity: '10 pcs',
    image: photo('1456735190827-d1262f71b8a3'),
  },
  {
    id: 'p-103',
    categoryId: 'stationery',
    name: 'A4 Printer Paper Ream',
    price: 260,
    quantity: '500 sheets',
    image: photo('1586075010923-2dd4570fb338'),
  },

  // Snacks & Drinks
  {
    id: 'p-201',
    categoryId: 'snacks',
    name: 'Masala Potato Chips',
    price: 20,
    quantity: '52 g',
    image: photo('1621447504864-d8686e12698c'),
  },
  {
    id: 'p-202',
    categoryId: 'snacks',
    name: 'Dark Chocolate Brownie Bites',
    price: 60,
    quantity: '4 pcs',
    image: photo('1606312619070-d48b4c652a52'),
  },
  {
    id: 'p-203',
    categoryId: 'snacks',
    name: 'Fresh Orange Juice',
    price: 45,
    quantity: '300 ml',
    image: photo('1600271886742-f049cd451bba'),
  },
  {
    id: 'p-204',
    categoryId: 'snacks',
    name: 'Canteen Vanilla Cupcake',
    price: 35,
    quantity: '1 pc',
    image: photo('1576618148400-f54bed99fcfd'),
  },

  // Study Gear
  {
    id: 'p-301',
    categoryId: 'study-gear',
    name: 'Scientific Calculator, Exam Approved',
    price: 1150,
    quantity: '1 unit',
    image: photo('1587145820266-a5951ee6f620'),
  },
  {
    id: 'p-302',
    categoryId: 'study-gear',
    name: 'Over-Ear Headphones for Library Hours',
    price: 1299,
    quantity: '1 pair',
    image: photo('1583394838336-acd977736f90'),
  },
  {
    id: 'p-303',
    categoryId: 'study-gear',
    name: 'Wireless Mouse',
    price: 499,
    quantity: '1 unit',
    image: photo('1527814050087-3793815479db'),
  },

  // Bottles & Mugs
  {
    id: 'p-401',
    categoryId: 'bottles',
    name: 'Matte Steel Water Bottle',
    price: 549,
    quantity: '750 ml',
    image: photo('1602143407151-7111542de6e8'),
  },
  {
    id: 'p-402',
    categoryId: 'bottles',
    name: 'Gym Shaker Bottle',
    price: 299,
    quantity: '600 ml',
    image: photo('1610824352934-c10d87b700cc'),
  },
  {
    id: 'p-403',
    categoryId: 'bottles',
    name: 'Ceramic Coffee Mug',
    price: 199,
    quantity: '350 ml',
    image: photo('1509042239860-f550ce710b93'),
  },

  // Room Essentials
  {
    id: 'p-501',
    categoryId: 'room',
    name: 'Adjustable LED Desk Lamp',
    price: 899,
    quantity: '1 lamp',
    image: photo('1507473885765-e6ed057f782c'),
  },
  {
    id: 'p-502',
    categoryId: 'room',
    name: 'Moulded Study Chair',
    price: 1799,
    quantity: '1 chair',
    image: photo('1517705008128-361805f42e86'),
  },
  {
    id: 'p-503',
    categoryId: 'room',
    name: 'Winter Moisturising Cream',
    price: 175,
    quantity: '150 ml',
    image: photo('1625772452859-1c03d5bf1137'),
  },

  // Campus Merch has no products yet: it is a real, valid category with an empty shelf.
];
