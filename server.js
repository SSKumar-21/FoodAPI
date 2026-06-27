const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Read Data
const getFood = () => {
    return JSON.parse(
        fs.readFileSync("./data/foods.json", "utf-8")
    );
};

// Save Data
const saveFood = (data) => {
    fs.writeFileSync(
        "./data/foods.json",
        JSON.stringify(data, null, 2)
    );
};



// ======================================
// HOME
// ======================================

app.get("/", (req, res) => {
    res.send("Food API Running...");
});



// ======================================
// GET ALL
// localhost:3000/foods
// ======================================

app.get("/foods", (req, res) => {

    const foods = getFood();

    res.status(200).json({
        success: true,
        total: foods.length,
        data: foods
    });

});



// ======================================
// RANDOM FOOD
// localhost:3000/foods/random
// ======================================

app.get("/foods/random", (req, res) => {

    const foods = getFood();

    const random =
        foods[Math.floor(Math.random() * foods.length)];

    res.json(random);

});



// ======================================
// GET BY ID
// localhost:3000/foods/5
// ======================================

app.get("/foods/:id", (req, res) => {

    const foods = getFood();

    const id = Number(req.params.id);

    const food = foods.find(f => f.id === id);

    if (!food) {
        return res.status(404).json({
            message: "Food Not Found"
        });
    }

    res.json(food);

});



// ======================================
// FILTER BY RATING
// localhost:3000/foods/rating/4.7
// ======================================

app.get("/foods/rating/:rating", (req, res) => {

    const foods = getFood();

    const rating = Number(req.params.rating);

    const result =
        foods.filter(food => food.rating >= rating);

    res.json(result);

});



// ======================================
// SEARCH USING QUERY PARAMETERS
// localhost:3000/search?category=Chinese
// localhost:3000/search?difficulty=Easy
// localhost:3000/search?veg=true
// localhost:3000/search?category=Chinese&difficulty=Easy
// ======================================

app.get("/search", (req, res) => {

    let foods = getFood();

    const { category, difficulty, veg } = req.query;

    if (category) {
        foods = foods.filter(
            food =>
                food.category.toLowerCase() ===
                category.toLowerCase()
        );
    }

    if (difficulty) {
        foods = foods.filter(
            food =>
                food.difficulty.toLowerCase() ===
                difficulty.toLowerCase()
        );
    }

    if (veg) {
        foods = foods.filter(
            food =>
                food.veg === (veg === "true")
        );
    }

    res.json(foods);

});



// ======================================
// POST
// localhost:3000/foods
// ======================================

app.post("/foods", (req, res) => {

    const foods = getFood();

    const newFood = {

        id: foods.length
            ? foods[foods.length - 1].id + 1
            : 1,

        name: req.body.name,
        image: req.body.image,
        video: req.body.video,

        ingredients:
            req.body.ingredients || [],

        procedure:
            req.body.procedure || [],

        rating:
            Number(req.body.rating),

        category:
            req.body.category,

        cookTime:
            Number(req.body.cookTime),

        difficulty:
            req.body.difficulty,

        veg:
            req.body.veg === true ||
            req.body.veg === "true"

    };

    foods.push(newFood);

    saveFood(foods);

    res.status(201).json({

        message: "Food Added",
        data: newFood

    });

});



// ======================================
// PUT
// Replace Entire Object
// localhost:3000/foods/5
// ======================================

app.put("/foods/:id", (req, res) => {

    const foods = getFood();

    const id = Number(req.params.id);

    const index =
        foods.findIndex(f => f.id === id);

    if (index === -1) {

        return res.status(404).json({
            message: "Food Not Found"
        });

    }

    foods[index] = {

        id,

        name: req.body.name,
        image: req.body.image,
        video: req.body.video,
        ingredients: req.body.ingredients,
        procedure: req.body.procedure,
        rating: Number(req.body.rating),
        category: req.body.category,
        cookTime: Number(req.body.cookTime),
        difficulty: req.body.difficulty,
        veg:
            req.body.veg === true ||
            req.body.veg === "true"

    };

    saveFood(foods);

    res.json({

        message: "Updated Successfully",
        data: foods[index]

    });

});



// ======================================
// PATCH
// Partial Update
// localhost:3000/foods/5
// ======================================

app.patch("/foods/:id", (req, res) => {

    const foods = getFood();

    const id = Number(req.params.id);

    const food =
        foods.find(f => f.id === id);

    if (!food) {

        return res.status(404).json({
            message: "Food Not Found"
        });

    }

    Object.assign(food, req.body);

    saveFood(foods);

    res.json({

        message: "Patched Successfully",
        data: food

    });

});



// ======================================
// DELETE
// localhost:3000/foods/5
// ======================================

app.delete("/foods/:id", (req, res) => {

    let foods = getFood();

    const id = Number(req.params.id);

    const exists =
        foods.some(food => food.id === id);

    if (!exists) {

        return res.status(404).json({
            message: "Food Not Found"
        });

    }

    foods =
        foods.filter(food => food.id !== id);

    saveFood(foods);

    res.json({

        message: "Deleted Successfully"

    });

});



app.listen(PORT, () => {

    console.log(`Server Running`);
    console.log(`http://localhost:${PORT}`);

});

/*
{
    "name":"Pizza",
    "image":"https://i.pinimg.com/736x/2f/e4/61/2fe4613a0adc6d8947d8e8ae62b2f9b0.jpg",
    "video":"video_urlhttps://www.youtube.com/results?search_query=pizza+recipe",
    "ingredients":[
        "Cheese",
        "Bread"
    ],
    "procedure":[
        "Bake"
    ],
    "rating":4.8,
    "category":"Italian",
    "cookTime":25,
    "difficulty":"Easy",
    "veg":true
}
*/