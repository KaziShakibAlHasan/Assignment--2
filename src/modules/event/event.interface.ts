export interface ECreate {
  title:string;
  description:string;
  category:string;
  date: string;
  location: string;
  total_seats: number;
  price: number;
}
export interface EUpdate {
  title?: string;
  description?: string;
  category?: string;
  date?: string;
  location?: string;
  total_seats?: number;
  price?: number;
}
export interface AUser {
    id: number,
    role: string
}