import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private storageKey = 'favoriteRecipes';

  getFavorites(): number[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  isFavorite(recipeId: number): boolean {
    return this.getFavorites().includes(recipeId);
  }

  add(recipeId: number): void {
    const favorites = this.getFavorites();
    if (!favorites.includes(recipeId)) {
      favorites.push(recipeId);
      localStorage.setItem(this.storageKey, JSON.stringify(favorites));
    }
  }

  remove(recipeId: number): void {
    const favorites = this.getFavorites().filter(id => id !== recipeId);
    localStorage.setItem(this.storageKey, JSON.stringify(favorites));
  }

  toggle(recipeId: number): void {
    this.isFavorite(recipeId)
      ? this.remove(recipeId)
      : this.add(recipeId);
  }
}
