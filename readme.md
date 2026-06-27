# 🍔 Food API

A beginner-friendly REST API built using **Node.js**, **Express.js**, and a **JSON file as a database**. This project is designed to teach students how APIs work, how CRUD operations are performed, and how to test APIs using Postman.

---

# Features

- ✅ GET all foods
- ✅ GET random food
- ✅ GET food by ID
- ✅ GET foods with rating greater than or equal to a value
- ✅ Search using Query Parameters
- ✅ POST (Create)
- ✅ PUT (Replace)
- ✅ PATCH (Update)
- ✅ DELETE
- ✅ JSON File Database
- ✅ Postman Ready

---

# Technologies Used

- Node.js
- Express.js
- File System (fs)
- JSON

---

# Folder Structure

```
FoodAPI
│
├── data
│   └── food.json
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

---

# Installation

Clone the repository

```bash
git clone <repository-url>
```

Move inside the project

```bash
cd FoodAPI
```

Install dependencies

```bash
npm install
```

Start the server

```bash
node server.js
```

or (if using nodemon)

```bash
nodemon server.js
```

---

# Server

```
http://localhost:3000
```

---

# API Endpoints

---

## Home

### Request

```
GET /
```

### Response

```
Food API Running...
```

---

## Get All Foods

### Request

```
GET /foods
```

---

## Get Random Food

### Request

```
GET /foods/random
```

---

## Get Food by ID

### Request

```
GET /foods/:id
```

Example

```
GET /foods/5
```

---

## Get Foods by Rating

Returns foods whose rating is greater than or equal to the provided rating.

### Request

```
GET /foods/rating/:rating
```

Example

```
GET /foods/rating/4.8
```

---

## Search Foods (Query Parameters)

### Endpoint

```
GET /search
```

### Examples

Search by Category

```
GET /search?category=Chinese
```

Search by Difficulty

```
GET /search?difficulty=Easy
```

Search Vegetarian Foods

```
GET /search?veg=true
```

Multiple Query Parameters

```
GET /search?category=Chinese&difficulty=Easy
```

---

## Create Food

### Request

```
POST /foods
```

### Body (JSON)

```json
{
    "name":"Pizza",
    "image":"image_url",
    "video":"youtube_link",
    "ingredients":["Cheese","Bread"],
    "procedure":["Bake"],
    "rating":4.8,
    "category":"Italian",
    "cookTime":20,
    "difficulty":"Easy",
    "veg":true
}
```

---

## Replace Food

### Request

```
PUT /foods/:id
```

Example

```
PUT /foods/5
```

Replace the entire object.

---

## Update Food

### Request

```
PATCH /foods/:id
```

Example

```
PATCH /foods/5
```

### Body

```json
{
    "rating":5,
    "cookTime":15
}
```

Updates only the specified fields.

---

## Delete Food

### Request

```
DELETE /foods/:id
```

Example

```
DELETE /foods/5
```

---

# Food Object

```json
{
    "id":1,
    "name":"Noodles",
    "image":"image_url",
    "video":"video_url",
    "ingredients":[
        "Noodles",
        "Capsicum"
    ],
    "procedure":[
        "Cook..."
    ],
    "rating":4.5,
    "category":"Chinese",
    "cookTime":20,
    "difficulty":"Easy",
    "veg":true
}
```

---

# HTTP Methods

| Method | Description |
|---------|-------------|
| GET | Read Data |
| POST | Create New Data |
| PUT | Replace Entire Data |
| PATCH | Update Selected Fields |
| DELETE | Delete Data |

---

# Route Parameters

Used to identify a specific resource.

Example

```
GET /foods/5
```

Access using

```javascript
req.params.id
```

---

# Query Parameters

Used to filter or search data.

Example

```
GET /search?category=Chinese
```

Access using

```javascript
req.query.category
```

---

# Request Body

Used with

- POST
- PUT
- PATCH

Access using

```javascript
req.body
```

---

# Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Resource Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Internal Server Error |

---

# Testing Using Postman

### GET

No body required.

---

### POST

Body

```
Raw
↓
JSON
```

Paste JSON object.

---

### PUT

Body

```
Raw
↓
JSON
```

Send the complete object.

---

### PATCH

Body

```
Raw
↓
JSON
```

Send only the fields you want to update.

---

### DELETE

No body required.

---

# Request Body Types

## Raw JSON

```
Content-Type

application/json
```

Example

```json
{
    "name":"Pizza",
    "rating":5
}
```

---

## x-www-form-urlencoded

Simple key-value pairs.

Example

```
name=Pizza
rating=5
category=Italian
```

---

## form-data

Used mainly for uploading files.

Example

```
name=Pizza
image=image.png
```

---

# CRUD Operations

| Operation | HTTP Method |
|------------|-------------|
| Create | POST |
| Read | GET |
| Update | PUT / PATCH |
| Delete | DELETE |

---

# Learning Outcomes

After completing this project, students will be able to:

- Understand REST APIs
- Understand HTTP methods
- Create API endpoints
- Work with route parameters
- Work with query parameters
- Handle JSON request bodies
- Read and write JSON files
- Perform CRUD operations
- Test APIs using Postman
- Understand HTTP status codes
- Build backend APIs using Express.js

---

# Future Improvements

- MongoDB Integration
- PostgreSQL Integration
- Authentication (JWT)
- File Uploads
- Pagination
- Sorting
- Validation
- API Documentation using Swagger
- Deployment on Render/Railway
- MVC Folder Structure

---

# Author

**Sidharth Kumar**

Built for teaching Backend Development and REST APIs using Node.js and Express.js.