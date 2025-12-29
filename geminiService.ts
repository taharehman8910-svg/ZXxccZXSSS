
import { GoogleGenAI, Type } from "@google/genai";
import { Expense, SpendingAnalysis } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFinancialInsights = async (expenses: Expense[]): Promise<SpendingAnalysis> => {
  if (expenses.length === 0) {
    return {
      insights: [],
      summary: "Add some expenses to get AI-powered financial insights!"
    };
  }

  const expenseData = expenses.map(e => ({
    name: e.name,
    amount: e.amount,
    category: e.category,
    date: e.date
  }));

  const prompt = `
    Act as a professional financial advisor. Analyze the following user expenses:
    ${JSON.stringify(expenseData)}

    Provide a concise summary of their spending habits and 3 specific, actionable insights to help them save money or optimize their budget.
    Return the response strictly in JSON format matching the schema provided.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            insights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  type: { 
                    type: Type.STRING,
                    description: "One of: saving, warning, advice"
                  }
                },
                required: ["title", "description", "type"]
              }
            }
          },
          required: ["summary", "insights"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result as SpendingAnalysis;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      insights: [{
        title: "Connection Error",
        description: "Unable to reach the AI financial advisor at this moment.",
        type: 'warning'
      }],
      summary: "We encountered an error analyzing your data."
    };
  }
};
