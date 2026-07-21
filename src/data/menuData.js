export const menuData = {
  pizzaDoner: {
    name: "Pizza Doner",
    price: 500,
    withFriesPrice: 600,
    description: "The ultimate combination of pizza and doner, baked to perfection."
  },
  doner: [
    { id: 'd1', name: "Crispy Regular Donner", description: "Regular Doner, Saucy Chicken Filling, Fill Up Special Sauce", price: 280, mealPrice: 480, image: "/crisp.png" },
    { id: 'd2', name: "BBQ Doner", description: "BBQ Doner, Saucy Chicken Filling, Fill Up Special Sauce with Extra BBQ Sauce", price: 300, mealPrice: 500, image: "/bbq.png" },
    { id: 'd3', name: "Jalapeno donor", description: "Jalapeno Doner, Saucy Chicken Filling, Fill Up Special Sauce with Extra Jalapeno", price: 300, mealPrice: 500, image: "/jalp.png" },
    { id: 'd4', name: "Cheese donor", description: "Cheese Doner, Saucy Chicken Filling, Fill Up Special Sauce with Extra Cheese", price: 320, mealPrice: 520, image: "/cheese.png" },
    { id: 'd5', name: "Supreme donor", description: "Supreme Doner, Saucy Chicken Filling, Full Cheese, Black Olives, Sweet Corn, Fill Up Special Sauce", price: 350, mealPrice: 550, image: "/supreme.png" },
  ],
  fries: [
    { id: 'f1', name: "Regular Fries", price: 230 },
    { id: 'f2', name: "Mayo Fries", price: 320 },
    { id: 'f3', name: "Cheese Mayo", price: 380 },
    { id: 'f4', name: "Chicken BBQ Fries", price: 400 },
    { id: 'f5', name: "Pizza Loaded Fries", price: 400, fullPrice: 620 }
  ],
  pasta: {
    name: "Fill up Pasta",
    halfPrice: 420,
    fullPrice: 620,
    description: "Delicious loaded pasta with our signature cheese blend and toppings.",
    image: "/pasta.png"
  },
  addMeals: [
    { id: 'am1', name: "Single Meal", description: "1-345ml Drink with Fries", price: 200, image: "/singleMeal.png" },
    { id: 'am2', name: "Duo Meal", description: "2-345ml Drink with Fries", price: 350, image: "/duoMeal.png" }
  ],
  addOns: [

    { id: 'ao1', name: "Up sauce", price: 40 },
    { id: 'ao2', name: "Sweet Corn", price: 40 },
    { id: 'ao3', name: "Olives", price: 40 },
    { id: 'ao4', name: "Jalapeno", price: 40 },
    { id: 'ao5', name: "Cheese", price: 50 }
  ],
  toppingOptions: [
    {
      id: 'to1',
      name: "Extra Olives",
      price: 40,
      description: "Add a savory twist to your meal with our Extra Olives, offering a burst of briny goodness that complements every bite of your delicious doner!",
      image: "/olives.png"
    },
    {
      id: 'to2',
      name: "Extra Sweet Corns",
      price: 40,
      description: "Brighten your doner with Extra Sweet Corns, adding a delightful crunch and a touch of sweetness to elevate every bite!",
      image: "/sweet-corn.png"
    }
  ],
  deals: [
    { id: 'deal-table', name: "TABLE FOR TWO", description: "2 Regular Doners\n1 Half Pasta\n2 Drinks 345ml", price: 990, image: "/deal.png" },
    { id: 'deal-1', name: "DEAL-1", description: "4 Regular Doners with 1 Ltr Drink", price: 1200, image: "/deal1.png" },
    { id: 'deal-2', name: "DEAL-2", description: "4 Jalapeno Doners with 1 Ltr Drink", price: 1300, image: "/deal1.png" },
    { id: 'deal-3', name: "DEAL-3", description: "4 BBQ Doners with 1 Ltr Drink", price: 1300, image: "/deal1.png" },
    { id: 'deal-4', name: "DEAL-4", description: "4 Chicken Cheese Doners with 1 Ltr Drink", price: 1350, image: "/deal1.png" },
    { id: 'deal-5', name: "DEAL-5", description: "4 Cheese & Supreme Doners with 1 Ltr Drink", price: 1470, image: "/deal1.png" }
  ]
};
