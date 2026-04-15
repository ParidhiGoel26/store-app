# 🛍️ React Store App

A responsive single-page e-commerce web application built using React.js that allows users to browse, search, and view product details from a public API.

---

## 🚀 Live Demo

🔗 https://your-netlify-link.netlify.app

---

## 📌 Features

- 🔍 Debounced Search functionality (optimized user input handling)
- 🛒 Product listing in responsive grid layout
- 🧾 Detailed product view with description and pricing
- ⭐ Ratings display for each product
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Fast and smooth navigation using React Router

---

## 🛠️ Technologies Used

- **React.js** (Create React App)
- **JavaScript (ES6+)**
- **HTML5 & CSS3**
- **Bootstrap** (for styling and responsiveness)
- **React Router DOM** (for navigation)
- **Git & GitHub** (version control)
- **Netlify** (deployment)

---

## 🌐 API Used

Data is fetched from:

👉 https://fakestoreapi.com/products

- Provides product title, image, price, description, and ratings
- No API key required

---

## 🧠 Key Architectural Decisions

### 🔹 Component-Based Structure

The app is divided into reusable components:


---

### 🔹 State Management

- Used React Hooks:
  - `useState` → to manage products, search input, loading, and error states
  - `useEffect` → to fetch data from API

- No external state management library (Redux) used to keep the app simple and lightweight

---

### 🔹 Routing

- Implemented using **React Router DOM**
- Routes:
  - `/` → Product list
  - `/product/:id` → Product detail page

---

### 🔹 Debounced Search

- Implemented using `setTimeout` inside `useEffect`
- Prevents unnecessary re-rendering on every keystroke
- Improves performance and user experience

---

### 🔹 Currency Conversion

- Converted USD prices to INR (₹) using a fixed rate
- Used `toLocaleString("en-IN")` for proper formatting

---

## 📦 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/store-app.git
cd store-app
#
