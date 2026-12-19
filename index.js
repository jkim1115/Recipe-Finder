const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

// Get seasonal recipes
app.get('/seasonal-recipes/:season', async (req, res) => {
    const season = req.params.season;

    const { data, error } = await supabase
        .from('seasonal_recipes')
        .select()
        .eq('season', season);

    if (error) {
      console.log(error);
      res.statusCode = 500;
      res.json({ message: 'Unable to retrieve recipes' });
  } else {
        res.json(data);
    }
});

// Get recipe details from TheMealDB
app.get('/recipe/:id', async (req, res) => {
    const id = req.params.id;

    await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then((response) => response.json())
        .then((data) => {
            res.json(data.meals);
        })
        .catch((error) => {
            console.log(error);
            res.statusCode = 500;
            res.json({ message: 'Unable to retrieve recipe' });
        });
});

// Search for recipes by ingredients
app.get('/search-recipes', async (req, res) => {
    const ingredients = req.query.ingredients.split(',');
    const recipes = [];
    const searchedIngredients = [];

    try {
        for (let i = 0; i < ingredients.length; i++) {
            const ingredient = ingredients[i].trim().toLowerCase();

            if (ingredient === '' || searchedIngredients.includes(ingredient)) {
                continue;
            }

            searchedIngredients.push(ingredient);

            await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredient)}`)
                .then((response) => response.json())
                .then((data) => {
                    if (data.meals) {
                        data.meals.forEach((meal) => {
                            const existingRecipe = recipes.find(
                                (recipe) => recipe.idMeal === meal.idMeal
                            );

                            if (existingRecipe) {
                                existingRecipe.matches++;
                            } else {
                                meal.matches = 1;
                                recipes.push(meal);
                            }
                        });
                    }
                });
        }

        recipes.sort((a, b) => b.matches - a.matches);
        res.json(recipes);

    } catch (error) {
        console.log(error);
        res.statusCode = 500;
        res.json({ message: 'Unable to search recipes' });
    }
});

// Save a favorite recipe
app.post('/favorites', async (req, res) => {
    const visitorId = req.body.visitorId;
    const mealId = req.body.mealId;

    if (!visitorId || !mealId) {
        res.statusCode = 400;
        return res.json({ message: 'Missing recipe or visitor ID' });
    }

    const { data, error } = await supabase
        .from('favorites')
        .insert([
            {
                visitor_id: visitorId,
                meal_id: mealId
            }
        ])
        .select();

    if (error) {
        console.log(error);
        res.statusCode = 500;
        res.json({ message: 'Unable to save recipe' });
    } else {
        res.json(data);
    }
});

// Get favorite recipes
app.get('/favorites/:visitorId', async (req, res) => {
    const visitorId = req.params.visitorId;

    const { data, error } = await supabase
        .from('favorites')
        .select()
        .eq('visitor_id', visitorId);

    if (error) {
        console.log(error);
        res.statusCode = 500;
        res.json({ message: 'Unable to retrieve favorites' });
    } else {
        res.json(data);
    }
});

app.listen(port, () => {
    console.log(`App is available on port: ${port}`);
});
