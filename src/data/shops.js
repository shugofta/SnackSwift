export const SHOPS = {
  1: {
    id: 1,
    name: 'Cafe Darbar',
    address: 'UB-3, BRAC University',
    menu: [
      { id: 1001, name: 'Khichuri',        price: 80 },
      { id: 1002, name: 'Naan',            price: 25 },
      { id: 1003, name: 'Hotdog',          price: 120 },
      { id: 1004, name: 'Beef Khichuri',   price: 120 },
      { id: 1005, name: 'Fried Rice',      price: 140 },
      { id: 1006, name: 'Fried Chicken',   price: 160 },
    ],
  },
  2: {
    id: 2,
    name: 'Sugar Rush',
    address: 'UB-2, BRAC University',
    menu: [
      { id: 2001, name: 'Chocolate Mousse', price: 180 },
      { id: 2002, name: 'Chocolate Cake',   price: 220 },
      { id: 2003, name: 'Chocolate Pie',    price: 200 },
    ],
  },
  3: {
    id: 3,
    name: 'SnacksLite.com',
    address: 'Courtyard, BRAC University',
    menu: [
      { id: 3001, name: 'Cha',     price: 12 },
      { id: 3002, name: 'Singara', price: 10 },
      { id: 3003, name: 'Samosa',  price: 15 },
    ],
  },
};

export const SHOP_LIST = Object.values(SHOPS);
