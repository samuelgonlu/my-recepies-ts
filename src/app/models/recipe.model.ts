export interface RecipeIngredient {
    ingredientId: number;
    quantity: number;
}
  
  
  export interface Recipe {
    id: number;
    name: string;
    image: string;
    instructions: string;
    ingredients: RecipeIngredient[];
  }