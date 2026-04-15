# 🛍️ React Store App

A responsive single-page e-commerce web application built using React.js that allows users to browse, search, and view product details from a public API.

---

## 🚀 Live Demo

🔗 https://dreamy-kitten-e30814.netlify.app/

---

## 📌 Features

- 🔍 Debounced Search functionality (optimized user input handling)
- 🛒 Product listing in responsive grid layout
- 🧾 Detailed product view with description and pricing
- ⭐ Ratings display for each product
- 💰 Price converted from USD ($) to INR (₹)
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Fast navigation using React Router

---

## 🛠️ Technologies Used

- React.js (Create React App)
- JavaScript (ES6+)
- HTML5 & CSS3
- Bootstrap (for styling and responsiveness)
- React Router DOM (for navigation)
- Git & GitHub (version control)
- Netlify (deployment)

---

## 🌐 API Used

👉 https://fakestoreapi.com/products

- Provides product title, image, price, description, and ratings
- No API key required

---

## 🧠 Key Architectural Decisions

### 🔹 Component-Based Structure

- Navbar.js  
- ProductList.js  
- ProductCard.js  
- ProductDetail.js  

---

### 🔹 State Management

- useState → manage products, search, loading, error  
- useEffect → fetch API data  

---

### 🔹 Routing

- `/` → Product List  
- `/product/:id` → Product Detail  

---

### 🔹 Debounced Search

- Implemented using `setTimeout`
- Improves performance by reducing unnecessary updates

---

### 🔹 Currency Conversion

- USD → INR using fixed rate  
- Used `toLocaleString("en-IN")`  

---

## 📦 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/ParidhiGoel26/store-app.git
cd store-app
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Run the Application

```bash
npm start
```

Runs on: http://localhost:3000

---

### 4️⃣ Build for Production

```bash
npm run build
```

---

## 📁 Folder Structure

```
src/
  components/
    Navbar.js
    ProductList.js
    ProductCard.js
    ProductDetail.js
  App.js
  index.js
```

---

## ⚠️ Deployment Note

- Deployed using Netlify  
- Added `_redirects` file:

```
/*    /index.html   200
```

---

## 🙌 Conclusion

This project demonstrates:

- React development  
- API integration  
- Component-based architecture  
- Responsive UI  
- Deployment workflow  

---

## 👩‍💻 Author

**Paridhi Goel**

GitHub: https://github.com/ParidhiGoel26
