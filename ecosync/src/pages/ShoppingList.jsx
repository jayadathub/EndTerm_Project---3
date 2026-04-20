import React, { useState, useEffect } from 'react';
import { Plus, ShoppingBasket, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebaseConfig';
import { collection, addDoc, query, where, onSnapshot, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import DashboardLayout from '../components/DashboardLayout';

const ShoppingList = () => {
  const { currentUser } = useAuth();
  const [items, setItems] = useState([]);
  const [newItemName, setNewItemName] = useState('');
  const [loading, setLoading] = useState(false);

  // Simple real-time sync for shopping items
  useEffect(() => {
    if (!currentUser) return;
    const q = query(collection(db, 'shoppingList'), where('userId', '==', currentUser.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = [];
      snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
      setItems(list);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [currentUser]);

  const addItem = async (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    await addDoc(collection(db, 'shoppingList'), {
      name: newItemName,
      completed: false,
      userId: currentUser.uid,
      createdAt: serverTimestamp()
    });
    setNewItemName('');
  };

  const toggleComplete = async (item) => {
    await updateDoc(doc(db, 'shoppingList', item.id), {
      completed: !item.completed
    });
  };

  const deleteItem = async (id) => {
    await deleteDoc(doc(db, 'shoppingList', id));
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Shopping List</h1>
          <p className="text-slate-500 mt-1">Plan your next sustainable grocery trip.</p>
        </div>

        {/* Quick Add Form */}
        <form onSubmit={addItem} className="flex gap-3">
          <input 
            type="text" 
            placeholder="Add an item (e.g. Eggs, Oats)..."
            className="flex-1 px-6 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
          />
          <button 
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-2xl shadow-lg transition-all transform active:scale-95"
          >
            <Plus size={24} />
          </button>
        </form>

        {/* List Items */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-10 text-center text-slate-400">Loading list...</div>
          ) : items.length > 0 ? (
            <div className="divide-y divide-slate-50">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group">
                  <div 
                    className="flex items-center gap-4 cursor-pointer flex-1"
                    onClick={() => toggleComplete(item)}
                  >
                    {item.completed ? (
                      <CheckCircle2 className="text-emerald-500" size={24} />
                    ) : (
                      <Circle className="text-slate-300" size={24} />
                    )}
                    <span className={`text-lg ${item.completed ? 'text-slate-400 line-through' : 'text-slate-700 font-medium'}`}>
                      {item.name}
                    </span>
                  </div>
                  <button 
                    onClick={() => deleteItem(item.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-20 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-200">
                <ShoppingBasket size={40} />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Your list is empty</h3>
              <p className="text-slate-500">Add items you need to restock.</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ShoppingList;
