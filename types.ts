export type Product = {
  name: string;
  price: string;
  img: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type Category = {
  name: string;
  img: string;
  count: string;
  description: string;
  products: Product[];
};
