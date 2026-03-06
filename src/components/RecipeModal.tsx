import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { Recipe, Difficulty } from '../types';

interface RecipeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (recipe: Omit<Recipe, 'id'>) => void;
  initialData?: Recipe | null;
}

const EMOJI_OPTIONS = ['🍗', '🍰', '🥗', '🍝', '🍔', '🍕', '🌮', '🍲', '🍳', '🍞', '🥩', '🐟', '🍤', '🍚', '🍜', '🍣', '🍦', '🍩', '🍪', '🍹'];

export function RecipeModal({ isOpen, onClose, onSave, initialData }: RecipeModalProps) {
  const [name, setName] = useState('');
  const [categoryEmoji, setCategoryEmoji] = useState('🍲');
  const [ingredients, setIngredients] = useState<string[]>(['']);
  const [prepMode, setPrepMode] = useState<string[]>(['']);
  const [prepTime, setPrepTime] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('Médio');

  const resetForm = () => {
    setName('');
    setCategoryEmoji('🍲');
    setIngredients(['']);
    setPrepMode(['']);
    setPrepTime('');
    setDifficulty('Médio');
  };

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setCategoryEmoji(initialData.categoryEmoji);
      setIngredients(initialData.ingredients.length ? initialData.ingredients : ['']);
      setPrepMode(initialData.prepMode.length ? initialData.prepMode : ['']);
      setPrepTime(initialData.prepTime);
      setDifficulty(initialData.difficulty);
    } else {
      resetForm();
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!name.trim() || !prepTime.trim()) return;

    const filteredIngredients = ingredients.filter(i => i.trim() !== '');
    const filteredPrepMode = prepMode.filter(p => p.trim() !== '');

    onSave({
      name,
      categoryEmoji,
      ingredients: filteredIngredients.length ? filteredIngredients : ['Ingrediente não informado'],
      prepMode: filteredPrepMode.length ? filteredPrepMode : ['Modo de preparo não informado'],
      prepTime,
      difficulty
    });
    onClose();
  };

  const handleIngredientChange = (index: number, value: string) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
  };

  const addIngredient = () => setIngredients([...ingredients, '']);
  const removeIngredient = (index: number) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    }
  };

  const handlePrepModeChange = (index: number, value: string) => {
    const newPrepMode = [...prepMode];
    newPrepMode[index] = value;
    setPrepMode(newPrepMode);
  };

  const addPrepStep = () => setPrepMode([...prepMode, '']);
  const removePrepStep = (index: number) => {
    if (prepMode.length > 1) {
      setPrepMode(prepMode.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-800">
            {initialData ? 'Editar Receita' : 'Nova Receita'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Nome da Receita *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Frango Assado com Batatas"
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Categoria (Emoji)</label>
              <div className="flex flex-wrap gap-2 p-2 border border-gray-200 rounded-xl h-12 overflow-y-auto">
                {EMOJI_OPTIONS.map(emoji => (
                  <button
                    key={emoji}
                    onClick={() => setCategoryEmoji(emoji)}
                    className={`text-xl hover:scale-110 transition-transform ${categoryEmoji === emoji ? 'bg-orange-100 rounded-md' : ''}`}
                    type="button"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Tempo de Preparo *</label>
              <input
                type="text"
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value)}
                placeholder="Ex: 45 minutos"
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Dificuldade</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white"
              >
                <option value="Fácil">Fácil</option>
                <option value="Médio">Médio</option>
                <option value="Difícil">Difícil</option>
              </select>
            </div>
          </div>

          {/* Ingredients */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-700">Ingredientes</label>
              <button onClick={addIngredient} type="button" className="text-orange-500 text-sm font-medium flex items-center gap-1 hover:text-orange-600">
                <Plus className="w-4 h-4" /> Adicionar
              </button>
            </div>
            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="text"
                  value={ing}
                  onChange={(e) => handleIngredientChange(idx, e.target.value)}
                  placeholder="Ex: 2 batatas médias"
                  className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeIngredient(idx)}
                  disabled={ingredients.length === 1}
                  className="p-3 text-gray-400 hover:text-red-500 disabled:opacity-50 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Prep Mode */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-700">Modo de Preparo</label>
              <button onClick={addPrepStep} type="button" className="text-orange-500 text-sm font-medium flex items-center gap-1 hover:text-orange-600">
                <Plus className="w-4 h-4" /> Adicionar Passo
              </button>
            </div>
            {prepMode.map((step, idx) => (
              <div key={idx} className="flex gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold text-sm shrink-0 mt-2">
                  {idx + 1}
                </span>
                <textarea
                  value={step}
                  onChange={(e) => handlePrepModeChange(idx, e.target.value)}
                  placeholder="Descreva este passo..."
                  className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none h-24"
                />
                <button
                  type="button"
                  onClick={() => removePrepStep(idx)}
                  disabled={prepMode.length === 1}
                  className="p-3 text-gray-400 hover:text-red-500 disabled:opacity-50 transition-colors self-start mt-1"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-100 transition-colors font-medium"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={!name.trim() || !prepTime.trim()}
            className="px-6 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 disabled:bg-orange-300 transition-colors font-medium"
          >
            Salvar Receita
          </button>
        </div>
      </div>
    </div>
  );
}
