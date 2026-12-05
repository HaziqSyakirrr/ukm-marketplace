export interface Listing {
  id: string;
  title: string;
  price: number;
  category: string;
  college: string;
  condition: string;
  image_url: string | null;
  is_sold: boolean;
  created_at: string;
}
