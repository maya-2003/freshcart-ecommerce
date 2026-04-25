# FreshCart 🛒

A clean, modern, and premium e-commerce storefront built with React and Tailwind CSS. 

FreshCart delivers a sleek shopping experience with smooth micro-animations, glassmorphic UI elements, and a responsive design that looks great on any device. 

## ✨ Features

- **Premium UI Design**: Glassmorphism, subtle gradients, and modern typography using the Inter font.
- **Dynamic Product Grid**: A responsive layout that adapts flawlessly to mobile, tablet, and desktop screens.
- **Interactive Elements**: Micro-animations on product cards (image zoom, hover states) and a sticky, animated navbar.
- **Authentication**: User login and registration flows (with protected routes).
- **Cart Management**: Add items to your cart seamlessly with integrated toast notifications.

## 🛠️ Tech Stack

- **Frontend Framework**: [React](https://reactjs.org/) (Powered by [Vite](https://vitejs.dev/) for lightning-fast builds)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [HeroUI](https://heroui.com/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **State & Data Fetching**: React Context API & [Axios](https://axios-http.com/)
- **Notifications**: [React Toastify](https://fkhadra.github.io/react-toastify/)

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/freshcart.git
   cd freshcart
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 📂 Project Structure

```
src/
├── Auth/              # Protected route wrappers and auth logic
├── Components/        # Reusable UI components (Navbar, Product, Footer, LoadingScreen)
├── Contexts/          # React Context providers (Auth, Counter)
├── Layouts/           # Main application layouts
├── Pages/             # Top-level page components (Home, Cart, Login, etc.)
├── Services/          # API calls and external service integrations
└── index.css          # Global styles and Tailwind directives
```
