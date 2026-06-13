import { useState, useEffect } from 'react';
import { Item, Category } from './types';
import { AddItemForm } from './components/AddItemForm';
import { ItemList } from './components/ItemList';
import { PlusCircle, Search, Filter, Compass } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

const STORAGE_KEY = 'campus-lost-and-found-items';
const USER_ID_KEY = 'campus-user-id';

const getUserId = () => {
  let id = localStorage.getItem(USER_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(USER_ID_KEY, id);
  }
  return id;
};

export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [currentUserId, setCurrentUserId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchCategory, setSearchCategory] = useState<Category | 'All'>('All');

  useEffect(() => {
    setCurrentUserId(getUserId());
    const savedItems = localStorage.getItem(STORAGE_KEY);
    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems));
      } catch (e) {
        console.error('Failed to parse items from local storage', e);
      }
    } else {
      const initialUserId = getUserId();
      setItems([
        {
          id: '1',
          title: 'Black Leather Wallet',
          description: 'Lost near the central library entrance, contains a student ID card.',
          category: 'Accessories',
          status: 'Lost',
          contact: '9876543210',
          createdAt: Date.now() - 100000,
          resolved: false,
          authorId: initialUserId,
        },
        {
          id: '2',
          title: 'Sony Wireless Headphones',
          description: 'Found in the main reading room on desk #42.',
          category: 'Gadgets',
          status: 'Found',
          contact: 'john@college.edu',
          createdAt: Date.now() - 50000,
          resolved: true,
          authorId: 'some-other-user',
        },
        {
          id: '3',
          title: 'Advanced DBMS Textbook',
          description: 'Left behind in the canteen. Has a blue cover.',
          category: 'Books',
          status: 'Lost',
          contact: 'priya@college.edu',
          createdAt: Date.now(),
          resolved: false,
          authorId: 'yet-another-user',
        }
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const handleAddItem = (newItemData: Omit<Item, 'id' | 'createdAt' | 'resolved' | 'authorId'>) => {
    const newItem: Item = {
      ...newItemData,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      resolved: false,
      authorId: currentUserId,
    };
    setItems([newItem, ...items]);
    setIsAdding(false);
  };

  const handleResolveItem = (id: string) => {
    const item = items.find(i => i.id === id);
    if (!item) return;

    const isResolving = !item.resolved;
    
    setItems(items.map((i) => 
      i.id === id ? { ...i, resolved: isResolving } : i
    ));
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = searchCategory === 'All' || item.category === searchCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-slate-900 font-sans selection:bg-violet-200 selection:text-violet-900">
      <div className="fixed inset-0 pointer-events-none flex justify-center overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-violet-200/40 blur-[140px]"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-orange-200/20 blur-[120px]"></div>
      </div>

      <header className="relative bg-[#0B0F19] pt-10 pb-32 z-10 overflow-hidden shadow-2xl shadow-slate-900/10 border-b border-slate-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-violet-600/30 via-fuchsia-600/10 to-transparent rounded-full blur-3xl mix-blend-screen"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-tr from-violet-600 to-fuchsia-500 rounded-2xl shadow-[0_0_40px_rgba(139,92,246,0.5)] border border-white/20 transform hover:scale-105 hover:rotate-6 transition-all duration-500 relative group">
                <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Compass className="w-8 h-8 text-white relative z-10" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-3xl font-display font-bold tracking-tight text-white drop-shadow-sm">
                  Campus <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 font-extrabold">L&F</span>
                </h1>
                <p className="text-slate-400 text-sm font-medium mt-1 tracking-wide">Reuniting lost items with their owners.</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-6">
          <h2 className="text-2xl font-display font-extrabold text-slate-800 tracking-tight drop-shadow-sm hidden sm:block">Recent Posts</h2>
          {!isAdding && (
            <button
              onClick={() => setIsAdding(true)}
              className="group relative inline-flex items-center px-7 py-3.5 font-bold text-white bg-slate-900 rounded-full overflow-hidden shadow-xl shadow-violet-900/20 hover:shadow-violet-900/40 transition-all active:scale-95 w-full sm:w-auto justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center">
                <PlusCircle className="mr-2 -ml-1 h-5 w-5 text-violet-300 group-hover:text-white transition-colors" aria-hidden="true" />
                <span>Post an Item</span>
              </div>
            </button>
          )}
        </div>

        <div className="mb-8 bg-white/80 backdrop-blur-3xl p-3 rounded-3xl sm:rounded-full shadow-xl shadow-slate-200/50 border border-white flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" aria-hidden="true" />
            </div>
            <input
              type="text"
              name="search"
              id="search"
              className="block w-full pl-12 pr-4 py-3.5 border-transparent rounded-full font-medium bg-white/60 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-500/30 md:text-sm transition-all shadow-inner shadow-slate-50"
              placeholder="Search by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative sm:max-w-[220px] w-full">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-slate-400" aria-hidden="true" />
            </div>
            <select
              className="block w-full pl-12 pr-10 py-3.5 border-transparent rounded-full font-medium bg-white/60 text-slate-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-500/30 md:text-sm transition-all appearance-none cursor-pointer shadow-inner shadow-slate-50"
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value as Category | 'All')}
            >
              <option value="All">All Categories</option>
              <option value="Accessories">Accessories</option>
              <option value="Books">Books</option>
              <option value="Gadgets">Gadgets</option>
              <option value="Other">Other</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-5 pointer-events-none text-slate-400">
              <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isAdding ? (
            <div className="mb-8">
              <AddItemForm onAdd={handleAddItem} onCancel={() => setIsAdding(false)} />
            </div>
          ) : null}
        </AnimatePresence>

        <ItemList 
          items={filteredItems} 
          currentUserId={currentUserId}
          onResolve={handleResolveItem} 
        />
      </main>
    </div>
  );
}
