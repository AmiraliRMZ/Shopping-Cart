export interface Product {
  id: number;
  name: string;
  price: number;
}

export const products: Product[] = [
  { id: 1, name: "Apple iPhone 15 Pro", price: 56000000 },
  { id: 2, name: "Samsung Galaxy S24 Ultra", price: 48500000 },
  { id: 3, name: "Sony WH-1000XM5 Headphones", price: 23900000 },
  { id: 4, name: "Apple MacBook Air M2", price: 62000000 },
  { id: 5, name: "Logitech MX Master 3S Mouse", price: 6300000 },
  { id: 6, name: "Dell XPS 13 Laptop", price: 58000000 },
  { id: 7, name: "Apple iPad Pro 11-inch", price: 45000000 },
  { id: 8, name: "JBL Charge 5 Bluetooth Speaker", price: 9800000 },
  { id: 9, name: "Casio G-Shock GA-2100 Watch", price: 5700000 },
  { id: 10, name: "Nintendo Switch OLED Console", price: 22500000 },
];
