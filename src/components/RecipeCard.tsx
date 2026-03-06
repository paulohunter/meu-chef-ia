import React from 'react';
import { Edit2, Trash2, Clock, BarChart } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeCardProps {
  key?: React.Key;
  recipe: Recipe;
  onEdit: (recipe: Recipe) => void;
  onDelete: (id: string) => void;
  onClick: (recipe: Recipe) => void;
}

export function RecipeCard({ recipe, onEdit, onDelete, onClick }: RecipeCardProps) {
  const difficultyColor = {
    'Fácil': 'text-green-600 bg-green-50 border-green-200',
    'Médio': 'text-yellow-600 bg-yellow-50 border-yellow-200',
    'Difícil': 'text-red-600 bg-red-50 border-red-200',
  }[recipe.difficulty] || 'text-gray-600 bg-gray-50 border-gray-200';

  return (
    <div 
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100 overflow-hidden flex flex-col cursor-pointer group"
      onClick={() => onClick(recipe)}
    >
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <span className="text-4xl bg-orange-50 p-3 rounded-2xl">{recipe.categoryEmoji}</span>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(recipe); }}
              className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
              title="Editar"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(recipe.id); }}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Deletar"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 leading-tight">
          {recipe.name}
        </h3>
        
        <div className="mt-auto pt-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-1.5 text-gray-500 font-medium">
            <Clock className="w-4 h-4" />
            <span>{recipe.prepTime}</span>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border font-medium ${difficultyColor}`}>
            <BarChart className="w-3.5 h-3.5" />
            <span>{recipe.difficulty}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
