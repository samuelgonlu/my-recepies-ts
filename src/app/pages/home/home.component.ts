import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IngredientsComponent } from '../../components/ingredients/ingredients.component';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IngredientsComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  recipes: Recipe[] = [];

  constructor(
    private recipeService: RecipeService,
    private router: Router
  ) {}

  onSearch(ids: number[]) {
    this.recipeService.getRecipesByIngredients(ids)
      .subscribe(r => this.recipes = r);
  }

  goTo(id: number) {
    this.router.navigate(['/recipe', id]);
  }
}
