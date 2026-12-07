import { useState, useEffect } from "react";

import Header from "./components/Header.jsx";
import RecipeCard from "./components/RecipeCard.jsx";
import RecipeForm from "./components/RecipeForm.jsx";
import UserForm from "./components/UserForm.jsx";

import {
    getRecipes,
    getUsers,
    getCategories,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    addUser
} from "./api.js";

import "./App.css";

function App() {
    const [recipes, setRecipes] = useState([]);
    const [users, setUsers] = useState([]);
    const [categories, setCategories] = useState([]);

    const [selectedCategory, setSelectedCategory] =
        useState("All");

    const [searchText, setSearchText] = useState("");

    const [editingRecipe, setEditingRecipe] =
        useState(null);

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(function () {
        loadData();
    }, []);

    async function loadData() {
        setIsLoading(true);
        setError("");

        try {
            const recipeData = await getRecipes();
            const userData = await getUsers();
            const categoryData = await getCategories();

            setRecipes(recipeData);
            setUsers(userData);
            setCategories(categoryData);

        } catch (error) {
            setError(
                "Unable to load Foodies. " + error.message
            );

        } finally {
            setIsLoading(false);
        }
    }

    async function handleSaveRecipe(recipeData) {
        setError("");
        setMessage("");
        setIsSaving(true);

        try {
            if (editingRecipe) {
                await updateRecipe(
                    editingRecipe.id,
                    recipeData
                );

                setMessage(
                    "Recipe updated successfully!"
                );

            } else {
                await addRecipe(recipeData);

                setMessage(
                    "Recipe added successfully!"
                );
            }

            setEditingRecipe(null);

            await loadData();

            return true;

        } catch (error) {
            setError(error.message);

            return false;

        } finally {
            setIsSaving(false);
        }
    }

    function handleEditRecipe(recipe) {
        setEditingRecipe(recipe);
        setError("");
        setMessage("");

        document.getElementById("recipe-form")
            .scrollIntoView({
                behavior: "smooth"
            });
    }

    function handleCancelEdit() {
        setEditingRecipe(null);
    }

    async function handleDeleteRecipe(id) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this recipe?"
        );

        if (!confirmed) {
            return;
        }

        setError("");
        setMessage("");
        setIsSaving(true);

        try {
            await deleteRecipe(id);

            if (
                editingRecipe &&
                editingRecipe.id === id
            ) {
                setEditingRecipe(null);
            }

            setMessage(
                "Recipe deleted successfully!"
            );

            await loadData();

        } catch (error) {
            setError(error.message);

        } finally {
            setIsSaving(false);
        }
    }

    async function handleAddUser(userData) {
        setError("");
        setMessage("");
        setIsSaving(true);

        try {
            await addUser(userData);

            setMessage(
                "New chef added successfully!"
            );

            await loadData();

            return true;

        } catch (error) {
            setError(error.message);

            return false;

        } finally {
            setIsSaving(false);
        }
    }

    const filteredRecipes = recipes.filter(
        function (recipe) {
            const matchesCategory =
                selectedCategory === "All" ||
                String(recipe.category) ===
                selectedCategory;

            const matchesSearch = recipe.name
                .toLowerCase()
                .includes(searchText.toLowerCase());

            return matchesCategory && matchesSearch;
        }
    );

    return (
        <div className="app">

            <Header />

            <main className="container">

                <section className="hero">

                    <div className="hero-text">

                        <p className="hero-label">
                            PERSONAL RECIPE COLLECTION
                        </p>

                        <h1>
                            Welcome to Foodies
                        </h1>

                        <p>
                            Browse, add and manage your
                            favourite recipes in one place.
                        </p>

                        <a
                            href="#recipe-form"
                            className="hero-button"
                        >
                            Add a Recipe
                        </a>

                    </div>

                </section>

                <section className="statistics">

                    <div className="stat-card">
                        <h2>{recipes.length}</h2>
                        <p>Recipes</p>
                    </div>

                    <div className="stat-card">
                        <h2>{users.length}</h2>
                        <p>Chefs</p>
                    </div>

                    <div className="stat-card">
                        <h2>{categories.length}</h2>
                        <p>Categories</p>
                    </div>

                </section>

                <div
                    className="notifications"
                    aria-live="polite"
                >

                    {error && (
                        <div className="error-message">

                            <p>{error}</p>

                            <button
                                type="button"
                                onClick={function () {
                                    setError("");
                                }}
                            >
                                Close
                            </button>

                        </div>
                    )}

                    {message && (
                        <div className="success-message">

                            <p>{message}</p>

                            <button
                                type="button"
                                onClick={function () {
                                    setMessage("");
                                }}
                            >
                                Close
                            </button>

                        </div>
                    )}

                </div>

                <section
                    className="recipe-section"
                    id="recipes"
                >

                    <div className="section-heading">

                        <div>
                            <h2>Recipe Collection</h2>

                            <p>
                                Browse all available recipes.
                            </p>
                        </div>

                        <span className="recipe-count">
                            {filteredRecipes.length} recipes
                        </span>

                    </div>

                    <input
                        className="search-input"
                        type="search"
                        aria-label="Search recipes"
                        placeholder="Search for a recipe..."
                        value={searchText}
                        onChange={function (event) {
                            setSearchText(
                                event.target.value
                            );
                        }}
                    />

                    <div className="filter-buttons">

                        <button
                            type="button"
                            className={
                                selectedCategory === "All"
                                    ? "filter-button active"
                                    : "filter-button"
                            }
                            onClick={function () {
                                setSelectedCategory("All");
                            }}
                        >
                            All Recipes
                        </button>

                        {categories.map(function (category) {
                            return (
                                <button
                                    type="button"
                                    key={category.id}
                                    className={
                                        selectedCategory ===
                                        String(category.id)
                                            ? "filter-button active"
                                            : "filter-button"
                                    }
                                    onClick={function () {
                                        setSelectedCategory(
                                            String(category.id)
                                        );
                                    }}
                                >
                                    {category.name}
                                </button>
                            );
                        })}

                    </div>

                    {isLoading && (
                        <p className="empty-message">
                            Loading recipes...
                        </p>
                    )}

                    {!isLoading &&
                        filteredRecipes.length === 0 && (
                            <div className="empty-message">

                                <p>No recipes found.</p>

                                <button
                                    type="button"
                                    className="filter-button"
                                    onClick={function () {
                                        setSelectedCategory(
                                            "All"
                                        );

                                        setSearchText("");
                                    }}
                                >
                                    Clear Filters
                                </button>

                            </div>
                        )
                    }

                    {!isLoading && (
                        <div className="recipe-grid">

                            {filteredRecipes.map(
                                function (recipe) {
                                    return (
                                        <RecipeCard
                                            key={recipe.id}
                                            recipe={recipe}
                                            onEdit={
                                                handleEditRecipe
                                            }
                                            onDelete={
                                                handleDeleteRecipe
                                            }
                                            isSaving={isSaving}
                                        />
                                    );
                                }
                            )}

                        </div>
                    )}

                </section>

                <div className="forms-grid">

                    <RecipeForm
                        key={
                            editingRecipe
                                ? editingRecipe.id
                                : "new-recipe"
                        }
                        users={users}
                        categories={categories}
                        editingRecipe={editingRecipe}
                        onSubmit={handleSaveRecipe}
                        onCancel={handleCancelEdit}
                        isSaving={isSaving}
                    />

                    <UserForm
                        users={users}
                        onAddUser={handleAddUser}
                        isSaving={isSaving}
                    />

                </div>

                <section className="panel categories-panel">

                    <h2>Recipe Categories</h2>

                    <div className="category-list">

                        {categories.map(function (category) {
                            return (
                                <div
                                    className="category-item"
                                    key={category.id}
                                >
                                    {category.name}
                                </div>
                            );
                        })}

                    </div>

                </section>

            </main>

            <footer className="footer">

                <h3>Foodies</h3>

                <p>Recipe Collection Manager</p>

                <p>Developed by Jessandra Wong</p>

            </footer>

        </div>
    );
}

export default App;