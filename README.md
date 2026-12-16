# FoodShow — Chef-Crafted Food Delivery

A modern, responsive food delivery web application built with pure **HTML5(HyperText Markup Language)**, **CSS3(Cascading Style Sheets)**, and **vanilla JavaScript**. Browse chef-crafted menus, customize dishes with spice levels and add-ons, apply promo codes in a slide-over cart drawer, and follow orders through an interactive 4-stage delivery tracker.

## Features

- **Menu Discovery & Filtering**
  - Live keyword search across dish names, kitchens, descriptions, and categories
  - Category tabs: *All Dishes*, *Wood-Fired Pizza*, *Smash Burgers*, *Ramen & Noodles*, *Harvest Bowls*, and *Desserts*
  - `Veg Only` dietary toggle, `Saved` favorites filter, and sorting (*Featured*, *Top Rated*, *Fastest Delivery*, *Price: Low to High*, *Price: High to Low*)
  - **Chef's Surprise Pick** button to jump straight into a random dish customization modal
- **Dish Customization Modal**
  - Select spice/preparation preferences (*Classic*, *Mild*, *Chef Spicy*)
  - Toggle dish-specific paid add-ons and add custom kitchen notes
  - Adjust quantities with live price calculation before adding to the order
- **Interactive Cart Drawer & Checkout**
  - Slide-over cart with per-item quantity steppers, customization summary, and item removal
  - Dynamic free-delivery progress bar (free delivery on orders **$35.00+**, otherwise **$3.99**)
  - Working promo codes:
    - `SHOW20` — 20% off your subtotal
    - `FREESHIP` — Free thermal delivery regardless of order total
  - Automatic 8% tax calculation and delivery address selector (saved locations or custom street input)
- **Live Order Tracker & Persistence**
  - Checkout submits into an interactive 4-stage order tracker (*Order Received* → *Chef Preparing & Plating* → *Courier Out for Delivery* → *Delivered Piping Hot*)
  - Cart, favorites, promo code, address, ETA, and active orders persist via `localStorage`
  - Full `Escape` key support to close drawers and modals

## Project Structure

```text
FoodShow/
├── index.html          # Semantic storefront layout, cart drawer, and modals
├── styles.css          # Responsive design system and component styling
├── app.js              # Menu data, filtering, cart state, promo logic, and tracker
├── README.md
└── assets/
    └── images/
        ├── hero-feast.jpg
        ├── pizza-margherita.jpg
        ├── burger-smash.jpg
        ├── ramen-tonkotsu.jpg
        ├── bowl-salmon.jpg
        └── dessert-lava.jpg
```

## Getting Started

No build tools or package installations are required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/newVersionZeroX/FOOD_SHOW.git
   cd FOOD_SHOW
   ```
2. **Run locally:**
   - Open `index.html` directly in your browser, **or**
   - Start a lightweight local server:
     ```bash
     python -m http.server 8123
     ```
     Then visit `http://localhost:8123`.

## Tech Stack
| TOOL | Description |
|:---:|:---:|
| **HTML5** | Accessible semantic markup with ARIA roles and dialog modals |
| **CSS3** | Custom properties, CSS Grid/Flexbox, responsive breakpoints, and subtle transitions (`Fraunces` + `Plus Jakarta Sans` via Google Fonts) |
| **Vanilla JavaScript (ES6+)** | State management, event delegation, dynamic DOM rendering, and `localStorage` persistence |
