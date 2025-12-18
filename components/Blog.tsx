import React from 'react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

const BLOG_POSTS = [
  {
    id: 1,
    title: "The Renaissance of Burmese Literature",
    excerpt: "Exploring how contemporary Myanmar authors are reshaping the narrative landscape and gaining international recognition.",
    author: "Thiri Thant",
    date: "Oct 12, 2024",
    category: "Culture",
    image: "https://picsum.photos/600/400?random=10"
  },
  {
    id: 2,
    title: "Why Audiobooks Are Booming in Yangon",
    excerpt: "With busy commutes and faster internet, audiobooks are becoming the preferred way to consume stories in the city.",
    author: "Kyaw Swar",
    date: "Oct 08, 2024",
    category: "Trends",
    image: "https://picsum.photos/600/400?random=11"
  },
  {
    id: 3,
    title: "Top 5 Cozy Reading Spots in Mandalay",
    excerpt: "From hidden garden cafes to quiet library corners, discover the best places to get lost in a book.",
    author: "Ei Ei Phyu",
    date: "Sep 28, 2024",
    category: "Lifestyle",
    image: "https://picsum.photos/600/400?random=12"
  },
  {
    id: 4,
    title: "Digital Libraries: A Student's Best Friend",
    excerpt: "How e-libraries are democratizing access to education and resources for university students across the country.",
    author: "Dr. Myo Min",
    date: "Sep 15, 2024",
    category: "Education",
    image: "https://picsum.photos/600/400?random=13"
  }
];

const Blog: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-[#1E3A8A] dark:text-white mb-4 tracking-tight">
           U Book <span className="text-[#2E7D32]">Blog</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-white/60 max-w-2xl mx-auto">
          Stories, insights, and updates from the world of literature and culture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {BLOG_POSTS.map((post) => (
          <article 
            key={post.id} 
            className="group glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="relative h-64 overflow-hidden">
                <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-900 dark:text-white flex items-center shadow-sm">
                    <Tag className="w-3 h-3 mr-1" />
                    {post.category}
                </div>
            </div>
            
            <div className="p-8">
                <div className="flex items-center text-xs text-slate-500 dark:text-white/50 mb-4 space-x-4">
                    <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {post.date}
                    </div>
                    <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {post.author}
                    </div>
                </div>
                
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 leading-tight group-hover:text-[#1E3A8A] dark:group-hover:text-blue-400 transition-colors">
                    {post.title}
                </h2>
                
                <p className="text-slate-600 dark:text-white/60 mb-6 leading-relaxed">
                    {post.excerpt}
                </p>

                <button className="flex items-center text-sm font-bold text-[#1E3A8A] dark:text-blue-400 group-hover:underline">
                    Read Article <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;