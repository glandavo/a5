# A5
## Authors
Names: Tanyawan Kylie Thongsrinoon, Gabrielle Neve Landavora

Emails: thongsrt@uci.edu, glandavo@uci.edu

## Project Basics
1. What framework(s) did you use?

Angular


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

We installed the same packages (and followed same instructions) as the A3 project to download and install Angular.


3. How long, in hours, did it take you to complete this assignment?

This took around 74 hours to complete, although we don't think we achieved all the points we wanted to achieve since we did take longer on the project and submitted a bit late.


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
    https://www.themealdb.com/api.php

    https://themealdb.com/documentation


    https://www.w3schools.com/css/css3_borders.asp

    I also asked Claude this prompt on how to get images from the mealDB to use in the site:

    "If I am using this database [link] would i use the <img [src]=blank alt=""> syntax? what file would I supposedly use it in?"

    We also asked Claude what kinds of files would be needed to make another page.

    "What kind of files would be needed to make another page? I already created a pages folder. Would I need ts or additional html pages?"

    We also asked for a refresher how to use the grid layout:

    "Could you give me a quick refresher how to use grid layout in CSS, or the simple syntax of how I would create one? Would this go in our styles.css file?"


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
None outside our pair.


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

*/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

We replaced Angular's defualt look with a few things. We used the Google Font Prompt for our site. We also changed the color scheme to have the main color as a grayish-blue. We also used a CSS grid for the recipe layout.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

The RecipeCard component has a recipe photo, name, and save button. It's used on the search and favorites page.

9. pages.

The search page lets you find recipes, while the favorites page lets you view saved recipes (once you've clicked on the save button on a card).

10. interactive feature(s).

There is a search feature to search for recipes, as well as a Save button, which would add those saved ones to your Favorites tab.

### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

Our app gets data from the public API TheMealDB. It makes 3 different requests, which is searching by recipe name, a list of categories, and a filter by the chosen category. The saved favorites are stored as a JSON string in the browser's localStorage, so they're still there after refreshing the page.This meaningfully impacts the UX because searcing with key words is efficient, rather than specific. They can also not lose recipes.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

We mainly designed with specifically responsive design in mind. We tested with the developer console and to test it on a phone sized screen as well, and it seemed to be working well. The images on the recipe cards should also scale to fit depending on if your screen shrinks or expands, and same on a phone screen. We also added alt text for the recipe cards.

