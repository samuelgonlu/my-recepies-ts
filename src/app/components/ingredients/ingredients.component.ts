import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ingredient } from '../../models/ingredient.model';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-ingredients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ingredients.component.html',
  styleUrls: ['./ingredients.component.scss']
})
export class IngredientsComponent {

  ingredients: Ingredient[] = [];
  selected: number[] = [];

  @Output() search = new EventEmitter<number[]>();

  constructor(private recipeService: RecipeService) {}

  ngOnInit(): void {
    this.recipeService.getIngredients()
      .subscribe(res => this.ingredients = res);
  }

  toggle(id: number) {
    this.selected.includes(id)
      ? this.selected = this.selected.filter(x => x !== id)
      : this.selected.push(id);
  }

  submit() {
    if (this.selected.length >= 2 && this.selected.length <= 5) {
      this.search.emit(this.selected);
    }
  }
}
