import React, { useState, useEffect } from 'react';
import { Search, Plus, Sparkles, ChefHat } from 'lucide-react';
import { Recipe } from './types';
import { RecipeCard } from './components/RecipeCard';
import { RecipeModal } from './components/RecipeModal';
import { AiRecipeModal } from './components/AiRecipeModal';
import { RecipeDetailsModal } from './components/RecipeDetailsModal';

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('meuchefia_recipes');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals state
  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  
  // Selected recipe state
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [viewingRecipe, setViewingRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    localStorage.setItem('meuchefia_recipes', JSON.stringify(recipes));
  }, [recipes]);

  const handleSaveRecipe = (recipeData: Omit<Recipe, 'id'>) => {
    if (editingRecipe) {
      setRecipes(recipes.map(r => r.id === editingRecipe.id ? { ...recipeData, id: r.id } : r));
    } else {
      const newRecipe: Recipe = {
        ...recipeData,
        id: crypto.randomUUID()
      };
      setRecipes([newRecipe, ...recipes]);
    }
    setEditingRecipe(null);
  };

  const handleDeleteRecipe = (id: string) => {
    // We can use a custom modal for confirmation, but for simplicity we'll just delete
    setRecipes(recipes.filter(r => r.id !== id));
  };

  const openEditModal = (recipe: Recipe) => {
    setEditingRecipe(recipe);
    setIsRecipeModalOpen(true);
  };

  const openDetailsModal = (recipe: Recipe) => {
    setViewingRecipe(recipe);
    setIsDetailsModalOpen(true);
  };

  const filteredRecipes = recipes.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2.5 rounded-xl">
              <ChefHat className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Meu Chef IA</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => { setEditingRecipe(null); setIsRecipeModalOpen(true); }}
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-orange-50 text-orange-600 hover:bg-orange-100 rounded-xl font-medium transition-colors"
            >
              <Plus className="w-5 h-5" />
              Nova Receita
            </button>
            <button
              onClick={() => setIsAiModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-white hover:bg-orange-600 rounded-xl font-medium transition-colors shadow-sm shadow-orange-500/20"
            >
              <Sparkles className="w-5 h-5" />
              <span className="hidden sm:inline">Gerar Receita com IA</span>
              <span className="sm:hidden">Gerar IA</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8 relative max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar receitas pelo nome..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-11 pr-4 py-4 bg-white border border-gray-200 rounded-2xl leading-5 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm shadow-sm transition-shadow hover:shadow-md"
          />
        </div>

        {/* Recipe Grid */}
        {recipes.length === 0 ? (
          <div className="text-center py-20 px-4">
            <div className="text-6xl mb-6">👨‍🍳</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Nenhuma receita ainda</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Sua cozinha está vazia! Adicione uma receita manualmente ou deixe nossa IA criar algo delicioso com o que você tem na geladeira.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setIsAiModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white hover:bg-orange-600 rounded-xl font-medium transition-colors shadow-sm"
              >
                <Sparkles className="w-5 h-5" />
                Gerar com IA
              </button>
              <button
                onClick={() => { setEditingRecipe(null); setIsRecipeModalOpen(true); }}
                className="flex items-center gap-2 px-6 py-3 bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 rounded-xl font-medium transition-colors shadow-sm"
              >
                <Plus className="w-5 h-5" />
                Adicionar Manualmente
              </button>
            </div>
          </div>
        ) : filteredRecipes.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-medium text-gray-800">Nenhuma receita encontrada</h3>
            <p className="text-gray-500 mt-1">Tente buscar por outro nome.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecipes.map(recipe => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onEdit={openEditModal}
                onDelete={handleDeleteRecipe}
                onClick={openDetailsModal}
              />
            ))}
          </div>
        )}
      </main>

      {/* Floating Action Button for mobile */}
      <button
        onClick={() => { setEditingRecipe(null); setIsRecipeModalOpen(true); }}
        className="sm:hidden fixed bottom-6 right-6 p-4 bg-orange-500 text-white rounded-full shadow-lg shadow-orange-500/30 hover:bg-orange-600 transition-colors z-40"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Modals */}
      <RecipeModal
        isOpen={isRecipeModalOpen}
        onClose={() => { setIsRecipeModalOpen(false); setEditingRecipe(null); }}
        onSave={handleSaveRecipe}
        initialData={editingRecipe}
      />

      <AiRecipeModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        onSave={handleSaveRecipe}
      />

      <RecipeDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => { setIsDetailsModalOpen(false); setViewingRecipe(null); }}
        recipe={viewingRecipe}
      />
    </div>
  );
}
