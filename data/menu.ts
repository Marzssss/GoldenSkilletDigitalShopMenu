export type MenuTag = "new" | "spicy" | "popular" | "chef-special" | "limited";
export type TimeWindow = "breakfast" | "all-day";

export interface MenuItem {
    id: string;
    name: string;
    description?: string;
    price: number;
    tags?: MenuTag[];
    timeWindows?: TimeWindow[];
}

export interface MenuCategory {
    id: string;
    name: string;
    description?: string;
    items: MenuItem[];
    sortOrder?: number;
}

export interface MenuMeta {
    restaurantName: string;
    tagline: string;
    address: string;
    hours: string;
    phone: string;
    lastUpdated?: string;
}

export interface PromoSlide {
    id: string;
    title: string;
    subtitle?: string;
    image?: string; // Path to image or placeholder type
    durationSeconds: number;
    active: boolean;
}

export interface Menu {
    meta: MenuMeta;
    categories: MenuCategory[];
    promos?: PromoSlide[];
}

export const menu: Menu = {
    meta: {
        restaurantName: "Golden Skillet",
        tagline: "Smashburgers • Cheesesteaks • Wings",
        address: "8600 Torresdale Ave, Philadelphia, PA 19136",
        hours: "Open Daily · 7:00 AM – 3:00 PM",
        phone: "267-668-8190",
        lastUpdated: "2025-01-01",
    },
    promos: [
        {
            id: "promo-wings",
            title: "32-Piece Wing Combo",
            subtitle: "The ultimate game day feast. $49.99",
            durationSeconds: 10,
            active: true,
        },
        {
            id: "promo-smash",
            title: "Triple Smashburger",
            subtitle: "Three stacks of perfection.",
            durationSeconds: 8,
            active: true,
        }
    ],
    categories: [
        {
            id: "coffee-espresso",
            name: "Coffee & Espresso",
            items: [
                { id: "espresso-single", name: "Espresso (Single)", price: 2.5 },
                { id: "espresso-double", name: "Espresso (Double)", price: 3.5 },
                { id: "macchiato", name: "Macchiato", price: 3.0 },
                { id: "caramel-macchiato", name: "Caramel Macchiato", price: 3.5 },
                { id: "cappuccino", name: "Cappuccino", price: 4.5 },
                { id: "latte", name: "Latte", price: 4.5 },
                { id: "americano", name: "Americano", price: 3.0 },
                { id: "hot-chocolate", name: "Hot Chocolate", price: 4.0 },
                { id: "coffee-small", name: "Regular Coffee (Small)", price: 2.0 },
                { id: "coffee-medium", name: "Regular Coffee (Medium)", price: 2.5 },
                { id: "coffee-large", name: "Regular Coffee (Large)", price: 3.0 },
            ],
            sortOrder: 1,
        },
        {
            id: "breakfast-sandwiches",
            name: "Breakfast Sandwiches",
            items: [
                { id: "bagel-cream-cheese", name: "Bagel With Cream Cheese", price: 4.99, timeWindows: ["breakfast"] },
                { id: "bagel-egg-cheese", name: "Bagel W/ Egg & Cheese", price: 5.99, timeWindows: ["breakfast"] },
                { id: "bagel-egg-cheese-sausage", name: "Bagel W/ Egg, Cheese & Sausage", price: 6.99, timeWindows: ["breakfast"] },
                {
                    id: "bagel-cream-cucumber-tomato",
                    name: "Bagel W/ Cream Cheese, Cucumber & Tomatoes",
                    price: 6.99,
                    timeWindows: ["breakfast"],
                },
                {
                    id: "croissant-egg-cheese",
                    name: "Croissant W/ Egg & Cheese",
                    price: 7.0,
                    timeWindows: ["breakfast"],
                },
                {
                    id: "croissant-egg-bacon-cheese",
                    name: "Croissant W/ Egg, Cheese & Bacon",
                    price: 7.9,
                    timeWindows: ["breakfast"],
                },
                {
                    id: "panini-egg-bacon-cheese",
                    name: "Panini Sandwich W/ Egg, Cheese & Bacon",
                    price: 8.9,
                    timeWindows: ["breakfast"],
                },
            ],
            sortOrder: 2,
        },
        {
            id: "burgers",
            name: "Burgers",
            items: [
                {
                    id: "smashburger-single",
                    name: "Smashburger (Single)",
                    description: "Onions, cheese, brioche bun",
                    price: 9.99,
                    tags: ["popular"],
                    timeWindows: ["all-day"],
                },
                {
                    id: "smashburger-double",
                    name: "Smashburger (Double)",
                    description: "Extra patty, onions, cheese, brioche bun",
                    price: 12.99,
                    tags: ["popular"],
                    timeWindows: ["all-day"],
                },
                {
                    id: "smashburger-triple",
                    name: "Smashburger (Triple)",
                    description: "Triple stack, onions, cheese, brioche bun",
                    price: 17.99,
                    tags: ["chef-special"],
                    timeWindows: ["all-day"],
                },
            ],
            sortOrder: 3,
        },
        {
            id: "sandwiches",
            name: "Sandwiches",
            items: [
                {
                    id: "cheesesteak",
                    name: "Cheesesteak",
                    description: "American / Whiz / Spicy or Chicken",
                    price: 12.99,
                    tags: ["popular"],
                    timeWindows: ["all-day"],
                },
                {
                    id: "chicken-cheesesteak-hoagie",
                    name: "Chicken Cheesesteak Hoagie",
                    description: "Lettuce, tomatoes, onions, cheese",
                    price: 13.99,
                    timeWindows: ["all-day"],
                },
                {
                    id: "buffalo-chicken-cheesesteak",
                    name: "Buffalo Chicken Cheesesteak",
                    price: 12.99,
                    tags: ["spicy"],
                    timeWindows: ["all-day"],
                },
                {
                    id: "chicken-parm",
                    name: "Chicken Parm",
                    description: "Marinara & mozzarella",
                    price: 12.99,
                    timeWindows: ["all-day"],
                },
                {
                    id: "crispy-chicken-sandwich",
                    name: "Crispy Chicken Sandwich",
                    description: "Brioche bun, cheese, pickles, lettuce, tomatoes",
                    price: 9.99,
                    timeWindows: ["all-day"],
                },
                {
                    id: "spicy-crispy-chicken-sandwich",
                    name: "Spicy Crispy Chicken Sandwich W/ Cheese",
                    price: 9.99,
                    tags: ["spicy"],
                    timeWindows: ["all-day"],
                },
            ],
            sortOrder: 4,
        },
        {
            id: "fries-tots",
            name: "Fries or Tater Tots",
            items: [
                { id: "fries-regular", name: "Regular", price: 7.25, timeWindows: ["all-day"] },
                { id: "fries-cheese", name: "Cheese", price: 8.99, timeWindows: ["all-day"] },
                { id: "fries-spicy-cheese", name: "Spicy Cheese", price: 8.99, tags: ["spicy"], timeWindows: ["all-day"] },
                {
                    id: "fries-loaded",
                    name: "Loaded",
                    description: "Steak meat & cheese",
                    price: 10.99,
                    tags: ["popular"],
                    timeWindows: ["all-day"],
                },
                { id: "pizza-fries", name: "Pizza Fries", price: 10.0, timeWindows: ["all-day"] },
            ],
            sortOrder: 5,
        },
        {
            id: "wings",
            name: "Wings",
            items: [
                { id: "wings-6pc", name: "6-Piece", price: 12.99, timeWindows: ["all-day"] },
                { id: "wings-8pc", name: "8-Piece", price: 15.99, timeWindows: ["all-day"] },
                { id: "wings-12pc", name: "12-Piece", price: 20.99, timeWindows: ["all-day"] },
                { id: "wings-16pc", name: "16-Piece", price: 24.99, timeWindows: ["all-day"] },
                { id: "wings-32pc-combo", name: "32-Piece Combo", price: 49.99, tags: ["chef-special"], timeWindows: ["all-day"] },
            ],
            sortOrder: 6,
        },
    ],
};
