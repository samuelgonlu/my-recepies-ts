import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Recipe } from '../models/recipe.model';
import { Ingredient } from '../models/ingredient.model';

export interface RecipesData {
  recipes: Recipe[];
  ingredients: Ingredient[];
}

@Injectable({
  providedIn: 'root'
})
export class RecipeService {

  private dataUrl = 'assets/data/recepies.json';

  constructor(private http: HttpClient) {}

  getData(): Observable<RecipesData> {
    return this.http.get<RecipesData>(this.dataUrl);
  }

  calculateIngredientCalories(
    ingredient: Ingredient,
    quantity: number
  ): number {
    return (ingredient.calories / ingredient.portion) * quantity;
  }

  calculateRecipeCalories(
    recipe: Recipe,
    ingredients: Ingredient[]
  ): number {
    return recipe.ingredients.reduce((total, ri) => {
      const ingredient = ingredients.find(
        i => i.id === ri.ingredientId
      );

      if (!ingredient) return total;

      return total + this.calculateIngredientCalories(
        ingredient,
        ri.quantity
      );
    }, 0);
  }

  getRecipesByIngredients(ids: number[]) {
    return this.http.get<any>(this.dataUrl).pipe(
      map(data =>
        data.recipes.filter((r: Recipe) =>
          ids.every(id =>
            r.ingredients.some(i => i.ingredientId === id)
          )
        )
      )
    );
  }

  getIngredients() {
    return this.http.get<any>(this.dataUrl)
      .pipe(map(data => data.ingredients as Ingredient[]));
  }
}
