# 🛒 Product Filter & Listing Website

A simple product catalog web app built with **HTML**, **CSS (TailwindCSS)**, and **JavaScript**, where users can:

- View products
- Filter by category
- Search by product name
- Dynamically load items from a dataset

---

## 📁 Project Structure

- `index.html`: Main HTML file (contains buttons, search box, and product container)
- `style.css` (optional): Custom styles (Tailwind mostly handles styling)
- `script.js`: JavaScript logic for rendering and filtering products

---

## ⚙️ Features

### ✅ Product Listing

- Products are stored in a JavaScript array of objects.
- Each product contains:
  - `name`
  - `price`
  - `category`
  - `description`

### ✅ Category Filter

- Dynamically created category buttons using:
  ```js
  [...new Set(products.map((i) => i.category))]
