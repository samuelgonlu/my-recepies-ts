import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { Ingredient } from '../models/ingredient.model';
import { Recipe } from '../models/recipe.model';

@Injectable({ providedIn: 'root' })
export class RecipeService {

  private url = 'assets/data/recepies.json';

  constructor(private http: HttpClient) {}

  getIngredients() {
    return this.http.get<any>(this.url)
      .pipe(map(data => data.ingredients as Ingredient[]));
  }

  getRecipesByIngredients(ids: number[]) {
    return this.http.get<any>(this.url).pipe(
      map(data =>
        data.recipes.filter((r: Recipe) =>
          ids.every(id =>
            r.ingredients.some(i => i.ingredientId === id)
          )
        )
      )
    );
  }

  getRecipeById(id: number) {
    return this.http.get<any>(this.url).pipe(
      map(data =>
        data.recipes.find((r: Recipe) => r.id === id)
      )
    );
  }
}
