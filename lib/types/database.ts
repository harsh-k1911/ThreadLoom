export type Seller = {
  id: string;
  business_name: string;
  whatsapp_number: string;
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: string;
  seller_id: string;
  code: number;
  name: string;
  price: number;
  sizes: string[];
  stock: number;
  status: "active" | "sold_out";
  photo_url: string | null;
  created_at: string;
  updated_at: string;
};
