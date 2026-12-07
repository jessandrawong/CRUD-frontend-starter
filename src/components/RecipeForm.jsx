import { useState } from "react";
import recipeImages from "../recipeImages.js";

function RecipeForm(props) {
    const recipe = props.editingRecipe;

    const [name, setName] = useState(
        recipe ? recipe.name : ""
    );

    const [ingredients, setIngredients] = useState(
        recipe ? recipe.ingredients : ""
    );

    const [author, setAuthor] = useState(
        recipe ? String(recipe.author) : ""
    );

    const [category, setCategory] = useState(
        recipe ? String(recipe.category) : ""
    );

    const [instructions, setInstructions] = useState(
        recipe ? recipe.instructions : ""
    );

    const [image, setImage] = useState(
        recipe ? recipe.image || "" : ""
    );

    async function handleSubmit(event) {
        event.preventDefault();

        const recipeData = {
            name: name.trim(),
            ingredients: ingredients.trim(),
            author: Number(author),
            category: Number(category),
            instructions: instructions.trim(),
            image: image
        };

        const success = await props.onSubmit(recipeData);

        if (success && !recipe) {
            setName("");
            setIngredients("");
            setAuthor("");
            setCategory("");
            setInstructions("");
            setImage("");
        }
    }

    return (
        <section className="panel" id="recipe-form">

            <h2>
                {recipe ? "Edit Recipe" : "Add New Recipe"}
            </h2>

            <p className="section-description">
                Share something delicious with Foodies.
            </p>

            <form onSubmit={handleSubmit}>

                <label htmlFor="recipe-name">
                    Recipe Name
                </label>

                <input
                    id="recipe-name"
                    type="text"
                    placeholder="Enter recipe name"
                    maxLength={150}
                    value={name}
                    onChange={function (event) {
                        setName(event.target.value);
                    }}
                    required
                />

                <label htmlFor="recipe-author">
                    Author
                </label>

                <select
                    id="recipe-author"
                    value={author}
                    onChange={function (event) {
                        setAuthor(event.target.value);
                    }}
                    required
                >

                    <option value="">
                        Select an author
                    </option>

                    {props.users.map(function (user) {
                        return (
                            <option
                                key={user.id}
                                value={user.id}
                            >
                                {user.name}
                            </option>
                        );
                    })}

                </select>

                <label htmlFor="recipe-category">
                    Category
                </label>

                <select
                    id="recipe-category"
                    value={category}
                    onChange={function (event) {
                        setCategory(event.target.value);
                    }}
                    required
                >

                    <option value="">
                        Select a category
                    </option>

                    {props.categories.map(function (item) {
                        return (
                            <option
                                key={item.id}
                                value={item.id}
                            >
                                {item.name}
                            </option>
                        );
                    })}

                </select>

                <label htmlFor="recipe-picture">
                    Recipe Picture (Optional)
                </label>

                <select
                    id="recipe-picture"
                    value={image}
                    onChange={function (event) {
                        setImage(event.target.value);
                    }}
                >

                    <option value="">
                        Select a picture
                    </option>

                    <option value="gbp.jpg">
                        Garlic Butter Prawns
                    </option>

                    <option value="lgs.png">
                        Lemon Grilled Salmon
                    </option>

                    <option value="at.png">
                        Avocado Toast
                    </option>

                    <option value="cc.png">
                        Chickpea Curry
                    </option>

                    <option value="cgbp.jpg">
                        Cheesy Garlic Butter Pasta
                    </option>

                    <option value="cmp.png">
                        Creamy Mushroom Pasta
                    </option>

                </select>

                {image !== "" && recipeImages[image] && (
                    <div className="image-preview">

                        <p>Picture Preview</p>

                        <img
                            src={recipeImages[image]}
                            alt="Selected recipe"
                        />

                        <button
                            type="button"
                            className="remove-image-button"
                            disabled={props.isSaving}
                            onClick={function () {
                                setImage("");
                            }}
                        >
                            Remove Picture
                        </button>

                    </div>
                )}

                <label htmlFor="ingredients">
                    Ingredients
                </label>

                <textarea
                    id="ingredients"
                    placeholder="Enter your ingredients"
                    rows="4"
                    value={ingredients}
                    onChange={function (event) {
                        setIngredients(event.target.value);
                    }}
                    required
                />

                <label htmlFor="instructions">
                    Cooking Instructions
                </label>

                <textarea
                    id="instructions"
                    placeholder="Enter cooking instructions"
                    rows="5"
                    value={instructions}
                    onChange={function (event) {
                        setInstructions(event.target.value);
                    }}
                    required
                />

                <button
                    type="submit"
                    className="primary-button"
                    disabled={props.isSaving}
                >
                    {props.isSaving
                        ? "Saving..."
                        : recipe
                            ? "Update Recipe"
                            : "Add Recipe"}
                </button>

                {recipe && (
                    <button
                        type="button"
                        className="cancel-button"
                        disabled={props.isSaving}
                        onClick={props.onCancel}
                    >
                        Cancel Editing
                    </button>
                )}

            </form>

        </section>
    );
}

export default RecipeForm;