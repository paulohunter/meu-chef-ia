import React from 'react';
import { X, Clock, BarChart, ChefHat } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeDetailsModalProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
}

export function RecipeDetailsModal({ recipe, isOpen, onClose }: RecipeDetailsModalProps) {
  if (!isOpen || !recipe) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-orange-50">
          <div className="flex items-center gap-4">
            <span className="text-4xl bg-white p-3 rounded-2xl shadow-sm">{recipe.categoryEmoji}</span>
            <h2 className="text-2xl font-bold text-gray-800">{recipe.name}</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors bg-white p-2 rounded-full shadow-sm">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-8">
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl text-gray-700 border border-gray-100">
              <Clock className="w-5 h-5 text-orange-500" />
              <span>{recipe.prepTime}</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl text-gray-700 border border-gray-100">
              <BarChart className="w-5 h-5 text-orange-500" />
              <span>{recipe.difficulty}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <ChefHat className="w-6 h-6 text-orange-500" />
              Ingredientes
            </h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-orange-400 mt-2 shrink-0" />
                  <span className="leading-relaxed">{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">📝</span>
              Modo de Preparo
            </h3>
            <ol className="space-y-4">
              {recipe.prepMode.map((step, idx) => (
                <li key={idx} className="flex gap-4 text-gray-700">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold text-sm shrink-0">
                    {idx + 1}
                  </span>
                  <p className="leading-relaxed pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
