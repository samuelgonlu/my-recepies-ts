import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../models/recipe.model';
import { Ingredient } from '../../models/ingredient.model';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent implements OnInit {

  recipe!: Recipe;
  ingredients: Ingredient[] = [];

  totalCalories = 0;

  caloriesByIngredient: {
    name: string;
    quantity: number;
    unit: string;
    calories: number;
  }[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService
  ) {}

  ngOnInit(): void {
    const recipeId = Number(this.route.snapshot.paramMap.get('id'));
  
    this.recipeService.getData().subscribe(data => {
      const recipe = data.recipes.find(r => r.id === recipeId);
      if (!recipe) return;
  
      this.recipe = recipe;
      this.ingredients = data.ingredients;
  
      // Preparar ingredientes completos con cantidad y tipo
      this.recipe.ingredients = this.recipe.ingredients.map(ri => {
        const ing = this.ingredients.find(i => i.id === ri.ingredientId);
        return {
          ...ri,
          name: ing?.name,
          typeQ: ing?.typeQ,
          calories: ing?.calories
        };
      });
  
      this.calculateCalories();
    });
  }

  returnhome() {
    this.router.navigate(['/']);
  }
  

  private calculateCalories(): void {
    let total = 0;

    this.caloriesByIngredient = this.recipe.ingredients.map(ri => {
      const ingredient = this.ingredients.find(
        i => i.id === ri.ingredientId
      );

      const calories = ingredient
        ? (ingredient.calories / ingredient.portion) * ri.quantity
        : 0;

      total += calories;

      return {
        name: ingredient?.name ?? '',
        quantity: ri.quantity,
        unit: ingredient?.typeQ ?? '',
        calories: Math.round(calories)
      };
    });

    this.totalCalories = Math.round(total);
  }
}
