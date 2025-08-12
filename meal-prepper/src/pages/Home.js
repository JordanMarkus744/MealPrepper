import React, { useState, useEffect } from "react";

export default function Home() {
    const [ingredients, setIngredients] = useState([]);

    useEffect(() => {
        // Make sure to replace url with backend api later
        /*fetch("http://localhost:5000/api/ingredients")
        .then(res => res.json())
        .then(json => setData(json))
        .catch(err => console.error("Error fetching data:", err));
        */
        setIngredients([
            { name: "Chicken" },
            { name: "Rice" },
            { name: "Broccoli" }
        ]);
        }, [])


    return (
        <div>
            <h2>Welcome to Meal Prepper</h2>
            <p>Meal Prepping done for you!</p>

            <h3>Ingredients from API:</h3>
            {ingredients.length > 0 ? (
                <ul>
                    {ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient.name}</li>
                    ))}
                </ul>
            ) : (
                <p>No ingredients yet.</p>
            )}
        </div>
    );
}