
import React from 'react';
import { SpendingAnalysis, AIInsight } from '../types';

interface Props {
  analysis: SpendingAnalysis | null;
  isLoading: boolean;
}

const InsightCard: React.FC<{ insight: AIInsight }> = ({ insight }) => {
  const getStyle = () => {
    switch (insight.type) {
      case 'saving': return { icon: 'fa-piggy-bank', color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100' };
      case 'warning': return { icon: 'fa-triangle-exclamation', color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' };
      default: return { icon: 'fa-lightbulb', color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100' };
    }
  };

  const style = getStyle();

  return (
    <div className={`p-4 rounded-xl border ${style.bg} ${style.border} flex gap-4 transition-all hover:shadow-sm`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-white ${style.color}`}>
        <i className={`fa-solid ${style.icon}`}></i>
      </div>
      <div>
        <h4 className={`font-bold text-sm ${style.color}`}>{insight.title}</h4>
        <p className="text-slate-600 text-xs mt-1 leading-relaxed">{insight.description}</p>
      </div>
    </div>
  );
};

const AIInsightsSection: React.FC<Props> = ({ analysis, isLoading }) => {
  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-10 bg-slate-100 rounded-lg w-3/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-24 bg-slate-100 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="py-12 border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <i className="fa-solid fa-sparkles text-slate-200 text-2xl"></i>
        </div>
        <p className="text-slate-400 text-sm max-w-[300px] text-center">
          Click the "Run AI Insight" button to get a personalized analysis of your spending habits.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
        <p className="text-slate-700 text-sm leading-relaxed italic">
          "{analysis.summary}"
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {analysis.insights.map((insight, idx) => (
          <InsightCard key={idx} insight={insight} />
        ))}
      </div>
    </div>
  );
};

export default AIInsightsSection;
