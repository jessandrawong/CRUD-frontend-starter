const API_URL = import.meta.env.VITE_API_URL ||
    "http://localhost:3000";

async function sendRequest(endpoint, options) {
    const response = await fetch(
        API_URL + endpoint,
        options
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Something went wrong"
        );
    }

    return data;
}

export async function getRecipes() {
    return await sendRequest("/recipes");
}

export async function getRecipe(id) {
    return await sendRequest("/recipes/" + id);
}

export async function getUsers() {
    return await sendRequest("/users");
}

export async function getCategories() {
    return await sendRequest("/categories");
}

export async function addRecipe(recipe) {
    return await sendRequest("/recipes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(recipe)
    });
}

export async function updateRecipe(id, recipe) {
    return await sendRequest("/recipes/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(recipe)
    });
}

export async function deleteRecipe(id) {
    return await sendRequest("/recipes/" + id, {
        method: "DELETE"
    });
}

export async function addUser(user) {
    return await sendRequest("/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    });
}