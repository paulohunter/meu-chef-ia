export type Difficulty = 'Fácil' | 'Médio' | 'Difícil';

export interface Recipe {
  id: string;
  name: string;
  categoryEmoji: string;
  ingredients: string[];
  prepMode: string[];
  prepTime: string;
  difficulty: Difficulty;
}
