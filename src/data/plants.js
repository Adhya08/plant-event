import monsteraImg from '../assets/monstera.png';
import snakeImg from '../assets/snake.png';

// Fallback images if something goes wrong, but we have assets now.
export const plants = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    price: 45,
    difficulty: 'Easy',
    light: 'Bright indirect',
    water: 'Weekly',
    description: 'The Swiss Cheese Plant is famous for its quirky natural leaf holes. A staple in modern interior design.',
    category: 'Indoor',
    image: monsteraImg,
  },
  {
    id: '2',
    name: 'Snake Plant',
    scientificName: 'Sansevieria trifasciata',
    price: 30,
    difficulty: 'Very Easy',
    light: 'Low to Bright',
    water: 'Monthly',
    description: 'Indestructible and stylish. The Snake Plant purifies air and thrives on neglect. Perfect for beginners.',
    category: 'Succulent',
    image: snakeImg,
  },
  {
    id: '3',
    name: 'Fiddle Leaf Fig',
    scientificName: 'Ficus lyrata',
    price: 55,
    difficulty: 'Hard',
    light: 'Bright direct',
    water: 'Weekly',
    description: 'Broad, violin-shaped leaves make this a dramatic statement piece for any bright room.',
    category: 'Tree',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800', 
  },
  {
    id: '4',
    name: 'Peace Lily',
    scientificName: 'Spathiphyllum',
    price: 25,
    difficulty: 'Easy',
    light: 'Low to Medium',
    water: 'Weekly',
    description: 'Elegant white blooms and lush leaves. It communicates its thirst by drooping dramatically.',
    category: 'Flowering',
    image: 'https://images.unsplash.com/photo-1593696954577-ab3d39317b97?auto=format&fit=crop&q=80&w=800',
  }
];
