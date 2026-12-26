// Temporary menu data (the backend does not return a menu yet).
// Prices, descriptions and ratings are samples. Photo for each dish: public/menu/<id>.png

export type Dish = {
  id: string;
  name: string;
  description: string;
  /** Final price in US dollars (after discount) */
  price: number;
  /** Discount percent, if any */
  discount?: number;
  /** Rating from 1 to 5 */
  rating: number;
};

export type MenuSection = { id: string; title: string; dishes: Dish[] };

export const menuCategories = [
  { id: "main", label: "Main Courses" },
  { id: "appetizer", label: "Appetizers" },
  { id: "dessert", label: "Desserts" },
  { id: "drink", label: "Drinks" },
] as const;

export type MenuCategoryId = (typeof menuCategories)[number]["id"];

// ids are kept so each dish still matches its photo
const specialties: Dish[] = [
  { id: "koofteh-berenji", name: "Herb & Rice Meatballs", description: "Rice, fresh herbs, split peas, prunes and walnuts", price: 15.5, discount: 20, rating: 5 },
  { id: "kashk-bademjan", name: "Creamy Eggplant Dip", description: "Eggplant, cultured cream, mint, walnuts and fried onion", price: 9.5, rating: 5 },
  { id: "mirza-ghasemi", name: "Smoked Eggplant Skillet", description: "Grilled eggplant, tomato, egg and garlic", price: 13.5, discount: 5, rating: 5 },
  { id: "baghali-ghatogh", name: "Butter Bean & Dill Skillet", description: "Butter beans, dill, egg, butter and garlic", price: 15, discount: 12, rating: 4 },
  { id: "falafel", name: "Falafel Plate", description: "Chickpeas, coriander, garlic, parsley and potatoes", price: 11, rating: 3 },
  { id: "kaleh-jush", name: "Walnut Cream Soup", description: "Cultured cream, walnuts, fried onion, mint and garlic", price: 10, discount: 6, rating: 4 },
  { id: "borani-bademjan", name: "Eggplant Yogurt Dip", description: "Eggplant, yogurt, garlic, olive oil and walnuts", price: 9, discount: 13, rating: 5 },
  { id: "bademjan-shekampor", name: "Stuffed Eggplant", description: "Eggplant, tomato, garlic, onion and fresh herbs", price: 16, discount: 15, rating: 4 },
  { id: "dolmeh-barg-kalam", name: "Stuffed Cabbage Rolls", description: "Cabbage, rice, split peas, herbs and spices", price: 14, discount: 8, rating: 5 },
  { id: "dolmeh-barg-mo", name: "Stuffed Grape Leaves", description: "Onion, rice, split peas, tomato, herbs and vinegar", price: 12, rating: 2 },
  { id: "kookoo-sabzi", name: "Garden Herb Frittata", description: "Fresh herbs, eggs, walnuts, barberries and spices", price: 12.5, discount: 10, rating: 4 },
  { id: "kookoo-sibzamini", name: "Potato Pancakes", description: "Potato, egg, onion, turmeric and herbs", price: 10.5, rating: 1 },
];

const international: Dish[] = [
  { id: "pasta-sabzijat", name: "Pasta Primavera", description: "Pasta, zucchini, bell pepper, mushrooms and cream sauce", price: 16, discount: 20, rating: 5 },
  { id: "pasta-bolonez", name: "Veggie Bolognese", description: "Spaghetti, soy mince, tomato sauce, garlic and Parmesan", price: 17, discount: 6, rating: 4 },
  { id: "ratatouille", name: "Ratatouille", description: "Eggplant, zucchini, tomato, pepper and olive oil", price: 14, discount: 14, rating: 4 },
  { id: "lasagna", name: "Spinach Lasagna", description: "Pasta layers, spinach, mushrooms, béchamel and cheese", price: 18, rating: 4 },
  { id: "sushi", name: "Veggie Sushi", description: "Sushi rice, nori, cucumber, avocado and soy sauce", price: 13, discount: 10, rating: 5 },
  { id: "pakora-sabzijat", name: "Vegetable Pakora", description: "Vegetables fried in spiced chickpea batter", price: 10, discount: 8, rating: 4 },
  { id: "calzone-esfenaj", name: "Spinach Calzone", description: "Spinach, ricotta, mozzarella and garlic", price: 15, discount: 7, rating: 5 },
  { id: "palak-paneer", name: "Palak Paneer", description: "Paneer, spinach, tomato, onion and garam masala", price: 17, discount: 10, rating: 4 },
];

const pizzas: Dish[] = [
  { id: "pizza-rokola", name: "Arugula Pizza", description: "Arugula, mozzarella, cherry tomatoes and olive oil", price: 17, discount: 3, rating: 5 },
  { id: "pizza-bademjan-zeytoon", name: "Eggplant & Olive Pizza", description: "Grilled eggplant, olives, mozzarella and Parmesan", price: 16, discount: 12, rating: 4 },
  { id: "pizza-sabzijat-khame", name: "Creamy Veggie Pizza", description: "Peas, corn, mushrooms, bell pepper and cream sauce", price: 17, discount: 12, rating: 4 },
  { id: "pizza-ghaarch", name: "Mushroom Pizza", description: "Mushrooms, mozzarella, garlic, onion and house sauce", price: 16, discount: 15, rating: 3 },
  { id: "pizza-pepperoni", name: "Spicy Pepper Pizza", description: "Red pepper, herbs, cheese and tomato sauce", price: 15, rating: 4 },
  { id: "pizza-esfenaj", name: "Spinach Ricotta Pizza", description: "Fresh spinach, onion, garlic, ricotta and olives", price: 19, discount: 10, rating: 5 },
  { id: "pizza-margherita", name: "Margherita Pizza", description: "Tomato, basil, mozzarella and olive oil", price: 14, discount: 13, rating: 2 },
  { id: "pizza-paneer", name: "Three Cheese BBQ Pizza", description: "Mozzarella, cheddar, barbecue sauce and olives", price: 16, discount: 16, rating: 3 },
];

const sandwiches: Dish[] = [
  { id: "sandwich-cutlet-makhsoos", name: "House Veggie Burger", description: "Veggie patty, potato, red beans, lettuce, pickles and tomato", price: 14, discount: 18, rating: 5 },
  { id: "sandwich-sosis-cocktail", name: "Veggie Hot Dog", description: "Plant-based sausage, potato, lettuce, pickles and sauce", price: 11, discount: 20, rating: 4 },
  { id: "sandwich-cutlet-kadoo", name: "Zucchini Fritter Sandwich", description: "Zucchini, carrot, potato, lettuce and tomato", price: 12, rating: 5 },
  { id: "panini-esfenaj", name: "Spinach Panini", description: "Mushrooms, spinach, onion, cream, mozzarella and paprika", price: 13, discount: 9, rating: 3 },
];

export const mainMenu: MenuSection[] = [
  { id: "iranian", title: "House Specialties", dishes: specialties },
  { id: "non-iranian", title: "International", dishes: international },
  { id: "pizza", title: "Pizzas", dishes: pizzas },
  { id: "sandwich", title: "Sandwiches", dishes: sandwiches },
];

const dish = (id: string, name: string, description: string, price: number, rating = 4): Dish => ({ id, name, description, price, rating });

// Sample data; add photos as public/menu/<id>.png
const appetizerMenu: MenuSection[] = [
  { id: "soups", title: "Soups", dishes: [
    dish("tomato-basil-soup", "Tomato Basil Soup", "Roasted tomatoes, basil and cream", 7.5, 5),
    dish("mushroom-soup", "Cream of Mushroom", "Mushrooms, thyme, garlic and cream", 8),
  ] },
  { id: "salads", title: "Salads", dishes: [
    dish("caesar-salad", "Caesar Salad", "Romaine, croutons, Parmesan and dressing", 10, 5),
    dish("greek-salad", "Greek Salad", "Cucumber, tomato, olives and feta", 9.5),
  ] },
  { id: "small-plates", title: "Small Plates", dishes: [
    dish("bruschetta", "Bruschetta", "Toasted bread, tomato, garlic and basil", 8),
    dish("garlic-bread", "Garlic Bread", "Baguette, garlic butter and herbs", 6),
  ] },
];

const dessertMenu: MenuSection[] = [
  { id: "cakes", title: "Cakes & Pies", dishes: [
    dish("cheesecake", "New York Cheesecake", "Cream cheese, biscuit base and berries", 8.5, 5),
    dish("apple-pie", "Apple Pie", "Apples, cinnamon and butter crust", 7),
  ] },
  { id: "ice-cream", title: "Ice Cream", dishes: [
    dish("vanilla-ice-cream", "Vanilla Ice Cream", "Two scoops of vanilla bean ice cream", 5),
    dish("chocolate-sundae", "Chocolate Sundae", "Ice cream, chocolate sauce and nuts", 6.5),
  ] },
  { id: "puddings", title: "Puddings", dishes: [
    dish("creme-brulee", "Crème Brûlée", "Vanilla custard with caramelized sugar", 8, 5),
    dish("chocolate-mousse", "Chocolate Mousse", "Dark chocolate and whipped cream", 7),
  ] },
];

const drinkMenu: MenuSection[] = [
  { id: "hot-drinks", title: "Hot Drinks", dishes: [
    dish("espresso", "Espresso", "Double shot", 3.5),
    dish("cappuccino", "Cappuccino", "Espresso, steamed milk and foam", 4.5, 5),
  ] },
  { id: "cold-drinks", title: "Cold Drinks", dishes: [
    dish("iced-tea", "Iced Tea", "Black tea, lemon and mint", 3.5),
    dish("lemonade", "House Lemonade", "Fresh lemon and sparkling water", 4),
  ] },
  { id: "juices", title: "Fresh Juices", dishes: [
    dish("orange-juice", "Orange Juice", "Freshly squeezed oranges", 5, 5),
    dish("carrot-juice", "Carrot Ginger Juice", "Carrot, ginger and apple", 5.5),
  ] },
];

export const menus: Partial<Record<MenuCategoryId, MenuSection[]>> = {
  main: mainMenu,
  appetizer: appetizerMenu,
  dessert: dessertMenu,
  drink: drinkMenu,
};
