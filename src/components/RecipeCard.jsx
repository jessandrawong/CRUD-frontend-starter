import recipeImages from "../recipeImages.js";

function RecipeCard(props) {
    const recipe = props.recipe;

    let imageUrl = "";

    if (recipe.image) {
        imageUrl = recipeImages[recipe.image] || "";
    }

    return (
        <article className="recipe-card">

            {imageUrl !== "" && (
                <img
                    className="recipe-image"
                    src={imageUrl}
                    alt={recipe.name}
                />
            )}

            {imageUrl === "" && (
                <div className="no-recipe-image">
                    <p>No picture available</p>
                </div>
            )}

            <div className="recipe-content">

                <span className="category-label">
                    {recipe.category_name}
                </span>

                <h3>{recipe.name}</h3>

                <p className="author">
                    By {recipe.author_name}
                </p>

                <h4>Ingredients</h4>

                <p>{recipe.ingredients}</p>

                <h4>Instructions</h4>

                <p>{recipe.instructions}</p>

                <div className="card-buttons">

                    <button
                        type="button"
                        className="edit-button"
                        disabled={props.isSaving}
                        onClick={function () {
                            props.onEdit(recipe);
                        }}
                    >
                        Edit Recipe
                    </button>

                    <button
                        type="button"
                        className="delete-button"
                        disabled={props.isSaving}
                        onClick={function () {
                            props.onDelete(recipe.id);
                        }}
                    >
                        Delete
                    </button>

                </div>

            </div>

        </article>
    );
}

export default RecipeCard;