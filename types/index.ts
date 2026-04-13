export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  icon: string;
  isPopular?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string[];
  experience: number;
  image: string;
  instagram?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  service: string;
  date: string;
  avatar?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'haircut' | 'beard' | 'interior' | 'team';
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  barber: string;
  date: string;
  time: string;
  notes?: string;
}

export interface NavLink {
  label: string;
  href: string;
}
