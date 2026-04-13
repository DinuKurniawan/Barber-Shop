import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'classic-haircut',
    name: 'Classic Haircut',
    description:
      'A timeless cut tailored to your style. Includes consultation, shampoo, and precision styling.',
    price: 50000,
    duration: 30,
    icon: 'Scissors',
    isPopular: false,
  },
  {
    id: 'fade-taper',
    name: 'Fade & Taper',
    description:
      'Seamless gradient from skin to length. Perfect for a clean, modern look that turns heads.',
    price: 75000,
    duration: 45,
    icon: 'Layers',
    isPopular: true,
  },
  {
    id: 'beard-trim',
    name: 'Beard Trim',
    description:
      'Sculpt and shape your beard to perfection with precision trimming and hot towel finish.',
    price: 35000,
    duration: 20,
    icon: 'Flame',
  },
  {
    id: 'hot-towel-shave',
    name: 'Hot Towel Shave',
    description:
      'An indulgent straight-razor shave with steaming towels, premium lather, and aftershave balm.',
    price: 65000,
    duration: 40,
    icon: 'Droplets',
  },
  {
    id: 'haircut-beard',
    name: 'Haircut + Beard',
    description:
      'The complete grooming package — precision haircut paired with a detailed beard sculpt.',
    price: 100000,
    duration: 60,
    icon: 'Crown',
    isPopular: true,
  },
  {
    id: 'kids-haircut',
    name: 'Kids Haircut',
    description:
      'Gentle, fun haircuts for the little gentlemen. Patient barbers who make kids feel at ease.',
    price: 40000,
    duration: 25,
    icon: 'Smile',
  },
  {
    id: 'hair-coloring',
    name: 'Hair Coloring',
    description:
      'Premium hair coloring with top-quality products. From subtle highlights to bold transformations.',
    price: 150000,
    duration: 90,
    icon: 'Palette',
  },
  {
    id: 'scalp-treatment',
    name: 'Scalp Treatment',
    description:
      'Revitalizing scalp therapy with essential oils and massage to promote healthy hair growth.',
    price: 85000,
    duration: 45,
    icon: 'Sparkles',
  },
];
