export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: 'user' | 'admin';
  created_at: string;
  last_login: string;
}

export interface Worker {
  id: string;
  name: string;
  phone: string;
  profile_photo_url: string | null;
  city: string | null;
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  customer_name: string;
  phone: string;
  function_date: string;
  address: string;
  city: string;
  created_at: string;
}
