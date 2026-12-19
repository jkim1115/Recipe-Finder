function getVisitorId() {
    let visitorId = localStorage.getItem('visitorId');

    if (!visitorId) {
        visitorId = crypto.randomUUID();
        localStorage.setItem('visitorId', visitorId);
    }

    return visitorId;
}

function saveRecipe() {
    const params = new URLSearchParams(window.location.search);
    const mealId = params.get('id');

    fetch('/favorites', {
        method: 'POST',
        body: JSON.stringify({
            visitorId: getVisitorId(),
            mealId: mealId
        }),
        headers: {
            'content-type': 'application/json'
        }
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error('Unable to save recipe');
            }

            return response.json();
        })
        .then((data) => {
            alert('Recipe saved to favorites!');
        })
        .catch((error) => {
            console.log(error);
            alert('Unable to save recipe.');
        });
}

async function loadFavorites() {
    document.getElementById('status').innerHTML = 'Loading favorites...';

    const visitorId = getVisitorId();
    const recipes = [];

    try {
        const response = await fetch(`/favorites/${visitorId}`);
        const data = await response.json();

        for (let i = 0; i < data.length; i++) {
            const recipeResponse = await fetch(`/recipe/${data[i].meal_id}`);
            const recipeData = await recipeResponse.json();

            if (recipeData && recipeData.length > 0) {
                recipes.push(recipeData[0]);
            }
        }

        displayRecipes(recipes);

        if (recipes.length === 0) {
            document.getElementById('status').innerHTML =
                'You have not saved any recipes yet.';
        }

    } catch (error) {
        console.log(error);
        document.getElementById('status').innerHTML =
            'Unable to load favorites.';
    }
}