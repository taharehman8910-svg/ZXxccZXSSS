
import React from 'react';
import { Expense, Category } from '../types';

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const getCategoryIcon = (category: Category) => {
  switch (category) {
    case Category.FOOD: return 'fa-utensils';
    case Category.TRANSPORT: return 'fa-car';
    case Category.HOUSING: return 'fa-house';
    case Category.ENTERTAINMENT: return 'fa-clapperboard';
    case Category.SHOPPING: return 'fa-bag-shopping';
    case Category.HEALTH: return 'fa-heart-pulse';
    default: return 'fa-circle-dot';
  }
};

const getCategoryColor = (category: Category) => {
  switch (category) {
    case Category.FOOD: return 'bg-orange-100 text-orange-600';
    case Category.TRANSPORT: return 'bg-blue-100 text-blue-600';
    case Category.HOUSING: return 'bg-purple-100 text-purple-600';
    case Category.ENTERTAINMENT: return 'bg-pink-100 text-pink-600';
    case Category.SHOPPING: return 'bg-indigo-100 text-indigo-600';
    case Category.HEALTH: return 'bg-emerald-100 text-emerald-600';
    default: return 'bg-slate-100 text-slate-600';
  }
};

const ExpenseList: React.FC<Props> = ({ expenses, onDelete }) => {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fa-solid fa-wallet text-slate-300 text-2xl"></i>
        </div>
        <p className="text-slate-500 text-sm">No transactions yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <div 
          key={expense.id} 
          className="group flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all"
        >
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${getCategoryColor(expense.category)}`}>
              <i className={`fa-solid ${getCategoryIcon(expense.category)}`}></i>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-slate-800 truncate max-w-[120px]">{expense.name}</h4>
              <p className="text-xs text-slate-500">{expense.date}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="font-bold text-slate-900 text-sm">
              -${expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <button 
              onClick={() => onDelete(expense.id)}
              className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
            >
              <i className="fa-solid fa-trash-can text-sm"></i>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
