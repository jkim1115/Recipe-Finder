# Recipe Finder

## Project Description

I created Recipe Finder to help people decide what meals they can make with the
ingredients they already have at home. I have struggled before with this same
issue, having many different ingredients in my apartment, but not knowing what
I can make with them. I wanted to make this process easier, especially for other
students and beginner cooks.

Users can enter ingredients they have available and find recipes that use those
ingredients. The recipes with the most matching ingredients will be shown first.
Users can also browse recipes based on the season, view cooking instructions,
and save recipes that they want to come back to later.

I also incorporated Chart.js to show the number of recipes based on ingredient
matches and Annyang to allow users to browse different seasons through voice
commands!

## Target Browsers

My website was designed for desktop browsers such as Google Chrome and Safari.
My website can also be accessed on mobile devices through Safari on iOS and
Chrome on Android.

[Developer Manual](docs/DeveloperManual.md)

---

# Developer Manual

## Installation

To install and work on this application:

1. Ensure that Node.js and npm are installed
2. Clone the GitHub repository
3. Open the project folder in VS Code
4. Run `npm ci` in the terminal to install the dependencies
5. Make sure that the necessary tables are set up in Supabase
6. Create a `.env` file with SUPABASE_URL and SUPABASE_KEY

More information about the database setup can be found in
[docs/setup.md](docs/setup.md).

## Running the Application

To run the application, open the terminal in the project folder and enter:

`node index.js`

Once the server is running, go to http://localhost:3000 in your browser to
access the website.

## API Endpoints

For my project, I created different API endpoints to allow the frontend to
communicate with the backend and retrieve or save the necessary information.

| Method | Endpoint                        | Description                                                                                                      |
| ------ | ------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| GET    | /seasonal-recipes/:season       | Retrieves recipe IDs from Supabase based on the season selected by the user.                                     |
| GET    | /recipe/:id                     | Retrieves the details of a selected recipe, including its ingredients and cooking instructions.                  |
| GET    | /search-recipes?ingredients=... | Finds recipes based on the ingredients entered by the user and ranks them by the number of matching ingredients. |
| POST   | /favorites                      | Saves a recipe that the user wants to come back to later.                                                        |
| GET    | /favorites/:visitorId           | Retrieves the recipes that the user has previously saved.                                                        |

I used Fetch API to make requests to these endpoints and display the
information on the website.

## Testing

To test the application, developers can run the website locally and go through
the different features to make sure they are working properly.

This includes searching for recipes using different ingredients, browsing
through the different seasons, viewing recipe details, and saving recipes to
their favorites. Furthermore, developers should test the chart and voice command
features.

Insomnia can also be used to test the individual API endpoints.

## Known Limitations

Although the website provides different ways for users to find recipes, there
are still some limitations to the application.

- Some ingredients may not be recognized by TheMealDB
- Users may need additional ingredients to make certain recipes
- Users can only access their saved recipes using the same browser
- Users are currently unable to remove recipes from their favorites
- Voice commands may not be supported by all browsers (ex: Chrome vs Safari)
- The availability of recipe information depends on TheMealDB

## Future Development

One thing I would like to improve in the future is the number of recipes
available for each season so that users have more options to choose from.
Currently, the website only shows 4 recipes per season, but I think I could
expand it in the future.

Furthermore, I would like to allow users to filter recipes based on dietary
restrictions and provide ingredient suggestions to make searching for recipes
easier.

I also think it would be beneficial to allow users to create accounts so that
they can access their favorite recipes from different devices, as well as give
users the option to remove recipes from their favorites.

Lastly, I would like to continue improving the layout of the website for users
accessing it through mobile devices. I feel like the current design supports
computer use, but I'm not too sure how the website will look on a phone.
