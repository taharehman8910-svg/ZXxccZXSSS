
import React, { useState, useEffect, useMemo } from 'react';
import { Expense, Category, SpendingAnalysis } from './types';
import { getFinancialInsights } from './geminiService';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SummaryDashboard from './components/SummaryDashboard';
import AIInsightsSection from './components/AIInsightsSection';

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('smartspend_expenses');
    return saved ? JSON.parse(saved) : [];
  });
  const [analysis, setAnalysis] = useState<SpendingAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    localStorage.setItem('smartspend_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (newExpense: Omit<Expense, 'id'>) => {
    const expense: Expense = {
      ...newExpense,
      id: Math.random().toString(36).substr(2, 9)
    };
    setExpenses(prev => [expense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const result = await getFinancialInsights(expenses);
      setAnalysis(result);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const totalSpending = useMemo(() => {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <i className="fa-solid fa-chart-pie text-xl"></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">SmartSpend <span className="text-indigo-600">AI</span></h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            <span className="hidden sm:inline">Track smarter, save better.</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Form and List */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <i className="fa-solid fa-plus-circle text-indigo-500"></i>
                Add Expense
              </h2>
              <ExpenseForm onAdd={addExpense} />
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 max-h-[600px] flex flex-col">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <i className="fa-solid fa-list text-indigo-500"></i>
                Recent Transactions
              </h2>
              <div className="overflow-y-auto flex-grow pr-2 custom-scrollbar">
                <ExpenseList expenses={expenses} onDelete={deleteExpense} />
              </div>
            </div>
          </div>

          {/* Right Column: Dashboard and AI */}
          <div className="lg:col-span-8 space-y-6">
            <SummaryDashboard expenses={expenses} total={totalSpending} />
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <i className="fa-solid fa-robot text-indigo-500"></i>
                  AI Financial Analysis
                </h2>
                <button 
                  onClick={runAnalysis}
                  disabled={isAnalyzing || expenses.length === 0}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                    isAnalyzing || expenses.length === 0
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-100'
                  }`}
                >
                  {isAnalyzing ? (
                    <>
                      <i className="fa-solid fa-circle-notch animate-spin"></i>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-wand-magic-sparkles"></i>
                      Run AI Insight
                    </>
                  )}
                </button>
              </div>

              <AIInsightsSection analysis={analysis} isLoading={isAnalyzing} />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
