function loadRecipe() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    document.getElementById('status').innerHTML = 'Loading recipe...';

    fetch(`/recipe/${id}`)
        .then((response) => response.json())
        .then((data) => {
            const recipe = data[0];

            document.getElementById('recipeName').textContent = recipe.strMeal;
            document.getElementById('recipeImage').src = recipe.strMealThumb;
            document.getElementById('recipeCategory').textContent =
                `Category: ${recipe.strCategory}`;

            document.getElementById('instructions').textContent =
                recipe.strInstructions;

            const ingredientList = document.getElementById('ingredientList');

            for (let i = 1; i <= 20; i++) {
                const ingredient = recipe[`strIngredient${i}`];
                const measurement = recipe[`strMeasure${i}`];

                if (ingredient && ingredient.trim() !== '') {
                    const item = document.createElement('li');
                    item.textContent = `${measurement || ''} ${ingredient}`;
                    ingredientList.appendChild(item);
                }
            }

            document.getElementById('status').innerHTML = '';
        })
        .catch((error) => {
            console.log(error);
            document.getElementById('status').innerHTML = 'Unable to load recipe.';
        });
}

window.onload = loadRecipe;