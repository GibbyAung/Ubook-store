import { Book, BookFormat } from './types';

// Generators for dummy data
const TITLES_FIRST = ["The", "A", "Journey to", "Secret of", "Lost", "Silent", "Hidden", "Dark", "Bright", "Eternal", "Golden", "Myanmar", "Royal", "Modern", "Future"];
const TITLES_SECOND = ["Mountain", "River", "Stars", "Mind", "Soul", "Empire", "Galaxy", "Forest", "City", "Ocean", "Pagoda", "Dynasty", "Wisdom", "Habits", "Design"];
const AUTHORS_FIRST = ["John", "Jane", "Robert", "Emily", "Michael", "Sarah", "William", "Jessica", "David", "Jennifer", "Thant", "Kyaw", "Su", "Min", "Hla"];
const AUTHORS_LAST = ["Smith", "Johnson", "Brown", "Williams", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Myint", "Zin", "Hlaing", "Oo", "Tun"];
const CATEGORIES = ["Fiction", "Non-Fiction", "Sci-Fi", "Mystery", "Biography", "History", "Self-Help", "Business", "Design", "Technology"];
const PUBLISHERS = ["Penguin Classics", "Picador", "Harper Collins", "Seikku Cho Cho", "Pyi Zone", "O'Reilly", "Packt", "Vintage", "Random House"];

// Curated Book Images from Unsplash
const BOOK_COVERS = [
  "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1519682337058-a5ca05e2886d?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1585241936939-be05368a5bc3?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1629196914375-f7e48f477b6d?auto=format&fit=crop&q=80&w=600"
];

// Helper to generate random ISBN
const generateISBN13 = () => `978-${Math.floor(Math.random() * 10000000000)}`;
const generateISBN10 = () => `${Math.floor(Math.random() * 1000000000)}`;

// Helper for dates
const randomDate = (start: Date, end: Date) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

// Generate future date for pre-orders
const futureDate = () => {
  const today = new Date();
  const future = new Date(today.setMonth(today.getMonth() + Math.floor(Math.random() * 6) + 1));
  return future.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

const generateBooks = (count: number): Book[] => {
  const books: Book[] = [];
  
  for (let i = 1; i <= count; i++) {
    const isPrint = Math.random() > 0.5;
    const format = isPrint ? BookFormat.PRINT : (Math.random() > 0.5 ? BookFormat.EBOOK : BookFormat.AUDIO);
    
    // Generate Price (8000 - 50000)
    const price = Math.floor(Math.random() * (50000 - 8000 + 1) + 8000);
    
    // 20% chance of discount
    const hasDiscount = Math.random() < 0.2;
    const discount = hasDiscount ? Math.floor(Math.random() * 30 + 10) : undefined;
    const oldPrice = hasDiscount ? Math.floor(price * (1 + (discount! / 100))) : undefined;

    // Pre-order logic (10% chance)
    const isPreOrder = Math.random() < 0.1;

    books.push({
      id: i.toString(),
      title: `${TITLES_FIRST[Math.floor(Math.random() * TITLES_FIRST.length)]} ${TITLES_SECOND[Math.floor(Math.random() * TITLES_SECOND.length)]}`,
      author: `${AUTHORS_FIRST[Math.floor(Math.random() * AUTHORS_FIRST.length)]} ${AUTHORS_LAST[Math.floor(Math.random() * AUTHORS_LAST.length)]}`,
      price: price,
      format: format,
      coverUrl: BOOK_COVERS[i % BOOK_COVERS.length], // Rotate through curated images
      description: 'A captivating book that takes you on a journey through imagination and knowledge. Perfect for readers of all ages. This masterpiece weaves together complex characters and stunning settings to create an unforgettable reading experience.',
      rating: Number((Math.random() * (5 - 3.5) + 3.5).toFixed(1)),
      category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
      publisher: PUBLISHERS[Math.floor(Math.random() * PUBLISHERS.length)],
      readingAge: Math.random() > 0.7 ? '12+' : '18+',
      totalPages: Math.floor(Math.random() * 500 + 150),
      dimensions: isPrint ? `${(Math.random() * 2 + 5).toFixed(1)} x ${(Math.random() * 1 + 0.5).toFixed(1)} x ${(Math.random() * 2 + 8).toFixed(1)} inches` : undefined,
      weight: isPrint ? `${(Math.random() * 20 + 10).toFixed(1)} ounces` : undefined,
      publicationDate: randomDate(new Date(2010, 0, 1), new Date()),
      language: "English",
      isbn10: generateISBN10(),
      isbn13: generateISBN13(),
      isBestSeller: !isPreOrder && Math.random() < 0.15, // 15% chance
      isNewArrival: !isPreOrder && Math.random() < 0.2, // 20% chance
      isPreOrder: isPreOrder,
      releaseDate: isPreOrder ? futureDate() : undefined,
      discount: discount,
      oldPrice: oldPrice
    });
  }
  return books;
};

// Generate 100 books
export const BOOKS: Book[] = generateBooks(100);

// Override first few to be specific curated items if desired
const curatedOverrides = [
  {
    id: '1',
    title: 'The Glass Hotel',
    author: 'Emily St. John Mandel',
    category: 'Fiction',
    isBestSeller: true,
    isbn13: '978-0525562943',
    language: 'English',
    coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: '2',
    title: 'Burmese Days',
    author: 'George Orwell',
    category: 'Historical Fiction',
    isBestSeller: true,
    language: 'English',
    coverUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: '3',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    category: 'Sci-Fi',
    isNewArrival: true,
    isbn13: '978-0593135204',
    coverUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: '7',
    title: 'From the Land of Green Ghosts',
    author: 'Pascal Khoo Thwe',
    category: 'Memoir',
    isBestSeller: true,
    language: 'English',
    coverUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: '88',
    title: 'Future of Myanmar',
    author: 'Thant Myint-U',
    category: 'History',
    isPreOrder: true,
    releaseDate: futureDate(),
    isBestSeller: false,
    isNewArrival: false,
    coverUrl: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?auto=format&fit=crop&q=80&w=600"
  }
];

// Apply overrides
curatedOverrides.forEach(override => {
    const idx = BOOKS.findIndex(b => b.id === override.id);
    if (idx !== -1) {
        BOOKS[idx] = { ...BOOKS[idx], ...override };
    }
});