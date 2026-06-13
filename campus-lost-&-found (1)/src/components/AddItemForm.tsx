import React, { useState } from 'react';
import { Item, Category, Status } from '../types';
import { motion } from 'motion/react';
import { PenLine } from 'lucide-react';

interface AddItemFormProps {
  onAdd: (item: Omit<Item, 'id' | 'createdAt' | 'resolved' | 'authorId'>) => void;
  onCancel: () => void;
}

export function AddItemForm({ onAdd, onCancel }: AddItemFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Accessories');
  const [status, setStatus] = useState<Status>('Lost');
  const [contact, setContact] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !contact) return;
    
    onAdd({
      title,
      description,
      category,
      status,
      contact,
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
      animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
      exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
      className="bg-white/90 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl shadow-slate-200/50 border border-white relative overflow-hidden my-4"
    >
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-orange-500"></div>
      <div className="flex items-center gap-3 mb-8 mt-1">
        <div className="p-2.5 bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-700 rounded-xl shadow-inner border border-violet-200/50">
          <PenLine className="w-5 h-5" strokeWidth={2.5} />
        </div>
        <h2 className="text-2xl font-display font-extrabold text-slate-800 tracking-tight">Post an Item</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Title</label>
          <input
            type="text"
            required
            className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all placeholder-slate-400"
            placeholder="e.g. Blue Umbrella"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Description</label>
          <textarea
            required
            className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all placeholder-slate-400 resize-none"
            placeholder="e.g. Forgot in library hall"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Category</label>
            <select
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-medium text-slate-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all cursor-pointer"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              <option value="Accessories">Accessories</option>
              <option value="Books">Books</option>
              <option value="Gadgets">Gadgets</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Status</label>
            <select
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-medium text-slate-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all cursor-pointer"
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
            >
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Contact Info</label>
          <input
            type="text"
            required
            className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all placeholder-slate-400"
            placeholder="Email or Phone Number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
        </div>

        <div className="flex justify-end space-x-4 pt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 text-sm font-bold text-slate-500 bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 text-sm font-bold text-white bg-slate-900 rounded-full shadow-lg shadow-violet-900/20 hover:shadow-violet-900/40 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2"
          >
            Submit Item
          </button>
        </div>
      </form>
    </motion.div>
  );
}
