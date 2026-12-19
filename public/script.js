let matchChart;

function searchRecipes() {
    const ingredients = document.getElementById('ingredients').value;

    document.getElementById('status').innerHTML = 'Loading recipes...';
    document.getElementById('recipeResults').innerHTML = '';

    fetch(`/search-recipes?ingredients=${encodeURIComponent(ingredients)}`)
        .then((response) => response.json())
        .then((data) => {
            displayRecipes(data);
            createMatchChart(data);
        })
        .catch((error) => {
            console.log(error);
            document.getElementById('status').innerHTML = 'Unable to load recipes.';
        });
}

async function loadSeason(season) {
    document.getElementById('chartContainer').style.display = 'none';
    document.getElementById('status').innerHTML = 'Loading recipes...';
    document.getElementById('recipeResults').innerHTML = '';

    const recipes = [];

    try {
        const response = await fetch(`/seasonal-recipes/${season}`);
        const data = await response.json();

        for (let i = 0; i < data.length; i++) {
            const recipeResponse = await fetch(`/recipe/${data[i].meal_id}`);
            const recipeData = await recipeResponse.json();

            if (recipeData && recipeData.length > 0) {
                recipes.push(recipeData[0]);
            }
        }

        displayRecipes(recipes);

    } catch (error) {
        console.log(error);
        document.getElementById('status').innerHTML = 'Unable to load recipes.';
    }
}

function displayRecipes(recipes) {
    const results = document.getElementById('recipeResults');

    results.innerHTML = '';

    if (recipes.length === 0) {
        document.getElementById('status').innerHTML = 'No recipes found.';
        return;
    }

    document.getElementById('status').innerHTML =
        `${recipes.length} recipes found.`;

    recipes.forEach((recipe) => {
        const card = document.createElement('div');
        card.className = 'recipe-card';

        const image = document.createElement('img');
        image.src = recipe.strMealThumb;
        image.alt = recipe.strMeal;

        const name = document.createElement('h3');
        name.textContent = recipe.strMeal;

        card.appendChild(image);
        card.appendChild(name);

        if (recipe.matches) {
            const matches = document.createElement('p');
            matches.textContent = `Matching ingredients: ${recipe.matches}`;
            card.appendChild(matches);
        }

        const button = document.createElement('button');
        button.textContent = 'View Recipe';

        button.onclick = function() {
            window.location.href = `recipe.html?id=${recipe.idMeal}`;
        };

        card.appendChild(button);
        results.appendChild(card);
    });
}

function createMatchChart(recipes) {
    const counts = {};

    recipes.forEach((recipe) => {
        if (counts[recipe.matches]) {
            counts[recipe.matches]++;
        } else {
            counts[recipe.matches] = 1;
        }
    });

    if (matchChart) {
        matchChart.destroy();
    }

    if (recipes.length === 0) {
        document.getElementById('chartContainer').style.display = 'none';
        return;
    }

    document.getElementById('chartContainer').style.display = 'block';

    matchChart = new Chart(document.getElementById('matchChart'), {
        type: 'bar',
        data: {
            labels: Object.keys(counts),
            datasets: [{
                label: 'Number of Recipes',
                data: Object.values(counts),
                backgroundColor: '#eadcf4'
            }]
        },
        options: {
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Number of Matching Ingredients'
                    }
                },
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function startVoiceCommands() {
    if (window.annyang) {
        const commands = {
            'show spring': function() {
                loadSeason('spring');
            },
            'show summer': function() {
                loadSeason('summer');
            },
            'show fall': function() {
                loadSeason('fall');
            },
            'show winter': function() {
                loadSeason('winter');
            }
        };

        annyang.addCommands(commands);
        annyang.start();
    } else {
        alert('Voice commands are not supported in this browser.');
    }
}

function stopVoiceCommands() {
    if (window.annyang) {
        annyang.abort();
    }
}