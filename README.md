# Foodies - Recipe Collection

Good food, happy moments.

## Description

Foodies is a full-stack recipe collection application
that allows users to create, view, update and delete
their favourite recipes.

## Developer

Jessandra Wong

## Features

- Display all recipes
- Add new recipes
- Edit existing recipes
- Delete recipes
- Search recipes by name
- Filter recipes by category
- Display recipe authors
- Add new chefs
- Display available categories
- Display recipe, chef and category counts
- Form validation
- Error handling
- Loading messages
- Success notifications
- Delete confirmation
- Responsive pink and turquoise design

## Technologies Used

### Frontend

- React
- Vite
- HTML
- CSS
- JavaScript
- Fetch API

### Backend

- Node.js
- Express.js
- PostgreSQL
- Supabase

### Development Tools

- VS Code
- Postman
- Git
- GitHub

## Installation

Install dependencies:

```bash
npm install
```

Create a .env file in the frontend root folder.

```env
VITE_API_URL=http://localhost:3000
```

Start the backend server before running the frontend.

Start the frontend:

```bash
npm run dev
```

## Local URLs

Frontend:

http://localhost:5175

Backend:

http://localhost:3000

## API Endpoints

| Method | Endpoint     | Description              |
| ------ | ------------ | ------------------------ |
| GET    | /            | API documentation        |
| GET    | /health      | Check API status         |
| GET    | /test-db     | Test database connection |
| GET    | /recipes     | Get all recipes          |
| GET    | /recipes/:id | Get one recipe           |
| POST   | /recipes     | Add a recipe             |
| PUT    | /recipes/:id | Update a recipe          |
| DELETE | /recipes/:id | Delete a recipe          |
| GET    | /users       | Get all users            |
| POST   | /users       | Add a user               |
| GET    | /categories  | Get all categories       |

## Add Recipe Example

POST /recipes

```json
{
  "name": "Mushroom Pasta",
  "ingredients": "Pasta, mushrooms, cream",
  "author": 1,
  "category": 1,
  "instructions": "Cook pasta and mix with sauce."
}
```

Author and category IDs must exist in the database.

## Update Recipe Example

PUT /recipes/1

```json
{
  "name": "Garlic Mushroom Pasta",
  "ingredients": "Pasta, mushrooms, garlic",
  "author": 1,
  "category": 1,
  "instructions": "Cook pasta and fry mushrooms."
}
```

Replace the recipe ID with an existing ID.

## Delete Recipe Example

DELETE /recipes/1

No request body is required.

## Add User Example

POST /users

```json
{
  "name": "Sophie",
  "email": "sophie@example.com"
}
```

## HTTP Status Codes

| Status | Description        |
| ------ | ------------------ |
| 200    | Successful request |
| 201    | Record created     |
| 400    | Invalid request    |
| 404    | Record not found   |
| 409    | Duplicate record   |
| 500    | Server error       |

## Database

The application uses three related tables:

- Users
- Recipes
- Categories

## Deployment

Frontend: Vercel

Backend: Railway

Database: Supabase

Live deployment links will be added after deployment.

## Security

Database credentials are stored in the backend
environment variables.

This project is an educational demonstration and
does not include authentication or authorization.

## Foodies

Made for food lovers.
