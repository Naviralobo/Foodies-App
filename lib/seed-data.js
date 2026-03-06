import { getDatabase } from "./database";

export async function seedDatabase() {
  const db = await getDatabase();
  const existingMeals = await db.get(`SELECT COUNT(*) as count FROM meals`);
  if (existingMeals.count > 0) {
    console.log("Database already seeded with meals. Skipping seeding.");
    return;
  }
  const sampleMeals = [
    {
      id: 1,
      instructions: `1. Cook spaghetti according to package instructions. 
        2. In a separate pan, cook pancetta until crispy. 
        3. In a bowl, whisk together eggs and cheese. 
        4. Drain spaghetti and return to pot. 
        5. Quickly mix in pancetta and egg mixture, stirring vigorously to create a creamy sauce. 
        6. Season with pepper and serve immediately.`,
      title: "Spaghetti Carbonara",
      description:
        "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.bgudberPinvX8Iw_XNiiAAHaE8?pid=Api&h=220&P=0",
      author: "Chef Mario",
      author_email: "mario@example.com",
      likes: 100,
      category: "Italian",
      servings: 4,
      prepTime: 15,
      cookTime: 20,
    },
    {
      id: 2,
      title: "Chicken Tikka Masala",
      description:
        "Tender chicken pieces cooked in a creamy tomato sauce with aromatic spices.",
      instructions:
        "1. Marinate chicken pieces in yogurt and spices for at least 1 hour. 2. Grill or broil chicken until cooked through. 3. In a pan, sauté onions and garlic, then add tomato puree and spices to create the sauce. 4. Simmer sauce until thickened, then add grilled chicken pieces. 5. Cook for an additional 10 minutes, allowing flavors to meld. 6. Serve hot with rice or naan bread.",
      image:
        "https://easychickenrecipes.com/wp-content/uploads/2019/03/chicken-tikka-masala-recipe-2-of-6.jpg",
      author: "Chef Anjali",
      author_email: "Anjali@exmple.com",
      likes: 150,
      category: "Indian",
      servings: 4,
      prepTime: 30,
      cookTime: 25,
    },
    {
      id: 3,
      title: "Vegan Buddha Bowl",
      description:
        "A healthy and colorful bowl packed with vegetables, grains, and a tahini-based dressing.",
      instructions: `1. Cook quinoa according to package instructions. 
        2. Roast sweet potatoes and chickpeas with olive oil and spices until crispy. 
        3. Prepare tahini dressing by whisking together tahini, lemon juice, garlic, and water until smooth. 
        4. Assemble bowl with quinoa, roasted vegetables, fresh greens, avocado slices, and a drizzle of tahini dressing. 
        5. Garnish with sesame seeds and serve.`,
      image:
        "https://tse3.mm.bing.net/th/id/OIP.F_yy3-U1LZmKQurG-DlDHgHaIL?pid=Api&h=220&P=0",
      author: "Chef Priya",
      author_email: "priya@exmple.com",
      likes: 200,
      category: "Vegan",
      servings: 2,
      prepTime: 25,
      cookTime: 10,
    },
  ];

  for (const meal of sampleMeals) {
    await db.run(
      `INSERT INTO meals 
      ( title, description, instructions, image, author, author_email, category, prep_time, cook_time,servings, likes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
      [
        meal.title,
        meal.description,
        meal.instructions,
        meal.image,
        meal.author,
        meal.author_email,
        meal.category,
        meal.prepTime,
        meal.cookTime,
        meal.servings,
        meal.likes,
      ],
    );
  }
  console.log("Database seeded with sample meals successfully");
}
