import React from 'react';
import { Item } from '../types';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ItemListProps {
  items: Item[];
  currentUserId: string;
  onResolve: (id: string) => void;
}

function getRelativeTime(timestamp: number): string {
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const seconds = Math.round((timestamp - Date.now()) / 1000);
  const minutes = Math.round(seconds / 60);
  const hours = Math.round(minutes / 60);
  const days = Math.round(hours / 24);

  if (Math.abs(seconds) < 60) {
    return 'just now';
  } else if (Math.abs(minutes) < 60) {
    return rtf.format(minutes, 'minute');
  } else if (Math.abs(hours) < 24) {
    return rtf.format(hours, 'hour');
  } else {
    return rtf.format(days, 'day');
  }
}

export function ItemList({ items, currentUserId, onResolve }: ItemListProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-20 bg-white/80 backdrop-blur-xl rounded-3xl border border-white shadow-xl shadow-slate-200/40">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-5 border border-slate-100 shadow-inner">
          <span className="text-4xl text-slate-300">🍃</span>
        </div>
        <p className="text-slate-700 font-display font-extrabold text-2xl tracking-tight">No items discovered yet.</p>
        <p className="text-slate-500 font-medium mt-2 text-sm">Click "Post an Item" to create the first entry.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden bg-white/90 backdrop-blur-2xl rounded-3xl shadow-xl shadow-slate-200/40 border border-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50/50">
            <tr>
              <th scope="col" className="px-7 py-6 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">
                Item Details
              </th>
              <th scope="col" className="px-7 py-6 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">
                Description
              </th>
              <th scope="col" className="px-7 py-6 text-left text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:table-cell">
                Category
              </th>
              <th scope="col" className="px-7 py-6 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">
                Status
              </th>
              <th scope="col" className="px-7 py-6 text-left text-xs font-bold text-slate-400 uppercase tracking-widest hidden sm:table-cell">
                Contact
              </th>
              <th scope="col" className="px-7 py-6 text-right text-xs font-bold text-slate-400 uppercase tracking-widest">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100/80">
            <AnimatePresence>
              {items.map((item) => {
                const isOwner = item.authorId === currentUserId;
                
                return (
                  <motion.tr 
                    key={item.id} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`${item.resolved ? 'bg-slate-50/50 opacity-80' : 'bg-white hover:bg-slate-50/80 hover:shadow-sm'} transition-all group`}
                  >
                    <td className="px-7 py-6 whitespace-nowrap">
                      <div className="flex flex-col gap-1.5">
                        <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          {item.title}
                          {item.resolved && (
                            <span className="px-2 py-0.5 inline-flex text-[10px] font-bold uppercase tracking-wider rounded-md bg-slate-200/50 text-slate-500 border border-slate-200">
                              Completed
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400 font-semibold tracking-wide uppercase">
                          {getRelativeTime(item.createdAt)}
                        </span>
                      </div>
                    </td>
                    <td className={`px-7 py-6 text-sm text-slate-600 max-w-[200px] xl:max-w-md truncate ${item.resolved ? 'line-through opacity-70' : 'font-medium'}`}>
                      {item.description}
                    </td>
                    <td className="px-7 py-6 whitespace-nowrap hidden md:table-cell">
                      <span className="px-3 py-1 inline-flex text-xs font-bold rounded-lg bg-slate-100 text-slate-600 border border-slate-200/60 shadow-sm">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-7 py-6 whitespace-nowrap">
                      <span className={`px-3.5 py-1.5 inline-flex text-xs font-extrabold tracking-widest uppercase rounded-lg shadow-sm border ${
                        item.resolved
                          ? 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                          : item.status === 'Lost' 
                            ? 'bg-rose-50 text-rose-600 border-rose-200 shadow-rose-100/50' 
                            : 'bg-emerald-50 text-emerald-600 border-emerald-200 shadow-emerald-100/50'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className={`px-7 py-6 whitespace-nowrap text-sm hidden sm:table-cell ${item.resolved ? 'text-slate-400 line-through' : 'text-slate-600 font-medium'}`}>
                      {item.contact}
                    </td>
                    <td className="px-7 py-6 whitespace-nowrap text-right text-sm font-medium flex items-center justify-end gap-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                      {isOwner && (
                        <button
                          onClick={() => onResolve(item.id)}
                          className={item.resolved 
                            ? "text-slate-500 hover:text-slate-700 transition-all flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 rounded-xl border border-slate-200 shadow-sm hover:shadow"
                            : "text-emerald-600 hover:text-emerald-700 transition-all flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-2 rounded-xl border border-emerald-200 shadow-sm hover:shadow"
                          }
                          title={item.resolved ? "Mark as Open" : "Mark as Completed"}
                        >
                          {item.resolved ? (
                            <>
                              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                              <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-wider">Reopen</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                              <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-wider">Resolve</span>
                            </>
                          )}
                        </button>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
