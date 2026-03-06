import React, { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Loader2, Sparkles, X } from 'lucide-react';
import { Recipe, Difficulty } from '../types';

interface AiRecipeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (recipe: Omit<Recipe, 'id'>) => void;
}

export function AiRecipeModal({ isOpen, onClose, onSave }: AiRecipeModalProps) {
  const [ingredientsInput, setIngredientsInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState<Omit<Recipe, 'id'> | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!ingredientsInput.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    setGeneratedRecipe(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Crie uma receita criativa usando os seguintes ingredientes: ${ingredientsInput}. Responda em português.`,
        config: {
          systemInstruction: "Você é um chef de cozinha criativo. Gere uma receita completa com base nos ingredientes fornecidos. Forneça um nome criativo, um emoji de categoria, uma lista de ingredientes com quantidades, um modo de preparo passo a passo, o tempo de preparo e o nível de dificuldade (Fácil, Médio ou Difícil).",
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Nome criativo da receita" },
              categoryEmoji: { type: Type.STRING, description: "Um emoji representando a categoria da receita (ex: 🍗, 🍰, 🥗)" },
              ingredients: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Lista de ingredientes com quantidades"
              },
              prepMode: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Modo de preparo passo a passo"
              },
              prepTime: { type: Type.STRING, description: "Tempo de preparo (ex: '30 minutos')" },
              difficulty: { type: Type.STRING, description: "Nível de dificuldade: 'Fácil', 'Médio' ou 'Difícil'" }
            },
            required: ["name", "categoryEmoji", "ingredients", "prepMode", "prepTime", "difficulty"]
          }
        }
      });

      if (response.text) {
        const recipeData = JSON.parse(response.text);
        // Validate difficulty
        if (!['Fácil', 'Médio', 'Difícil'].includes(recipeData.difficulty)) {
          recipeData.difficulty = 'Médio';
        }
        setGeneratedRecipe(recipeData as Omit<Recipe, 'id'>);
      } else {
        setError('Não foi possível gerar a receita. Tente novamente.');
      }
    } catch (err) {
      console.error("Erro ao gerar receita:", err);
      setError('Ocorreu um erro ao conectar com a IA. Verifique sua conexão e tente novamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (generatedRecipe) {
      onSave(generatedRecipe);
      setIngredientsInput('');
      setGeneratedRecipe(null);
      onClose();
    }
  };

  const handleClose = () => {
    setIngredientsInput('');
    setGeneratedRecipe(null);
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-orange-500" />
            Gerar Receita com IA
          </h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {!generatedRecipe ? (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                O que você tem na geladeira?
              </label>
              <textarea
                value={ingredientsInput}
                onChange={(e) => setIngredientsInput(e.target.value)}
                placeholder="Ex: frango, batata, creme de leite, alho..."
                className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none h-32"
              />
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !ingredientsInput.trim()}
                className="w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Gerando magia culinária...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Criar Receita
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <span className="text-4xl mb-2 block">{generatedRecipe.categoryEmoji}</span>
                <h3 className="text-2xl font-bold text-gray-800">{generatedRecipe.name}</h3>
                <div className="flex items-center justify-center gap-4 mt-2 text-sm text-gray-600">
                  <span>⏱️ {generatedRecipe.prepTime}</span>
                  <span>📊 {generatedRecipe.difficulty}</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2 border-b pb-1">Ingredientes</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {generatedRecipe.ingredients.map((ing, idx) => (
                    <li key={idx}>{ing}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2 border-b pb-1">Modo de Preparo</h4>
                <ol className="list-decimal list-inside space-y-2 text-gray-600">
                  {generatedRecipe.prepMode.map((step, idx) => (
                    <li key={idx} className="pl-1">{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>

        {generatedRecipe && (
          <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button
              onClick={() => setGeneratedRecipe(null)}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-100 transition-colors font-medium"
            >
              Tentar Outra
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors font-medium"
            >
              Salvar no Catálogo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
