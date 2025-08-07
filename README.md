# 🛍️ ShopEZ Chatbot Frontend (React + Vite)

A modern and responsive **React + Vite** frontend for the **ShopEZ AI-powered Buyer Assistant** chatbot. This web app offers a conversational UI for users to interact with the ShopEZ bot, ask product-related questions, and enjoy a seamless e-commerce support experience.

---

## ✨ Features

* 💬 Conversational chat UI with Markdown support
* ⚡ Real-time interaction with ShopEZ AI Assistant
* 📱 Fully responsive design using **Tailwind CSS**
* 🔐 Session-based user chat tracking
* 🌐 API integration with backend via **Axios**
* 🚀 Built with Vite for blazing-fast development

---

## 🚀 Getting Started

### ✅ Prerequisites

* **Node.js** v16 or higher
* **npm** or **yarn**

---

### 📦 Installation

1. **Clone the repository:**

   ```bash
   git clone <your-repo-url>
   cd shopez-chatbot-fe
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   ```

---

### ⚙️ Environment Variables

Create a `.env` file in the root directory and define the API base URL:

```
VITE_API_BASE_URL=http://localhost:8000  # or your deployed backend endpoint
```

---

### ▶️ Running the App

Start the development server:

```bash
npm run dev
# or
yarn dev
```

The app will be available at: [http://localhost:5173](http://localhost:5173)

---

## 🧠 Usage

* Type your question in the chat input (e.g., “How can I return a product?”)
* Press **Enter** or click the **Send** button.
* The ShopEZ bot will respond with relevant answers, help topics, or product information.

---

## 🗂 Project Structure

```
shopez-chatbot-fe/
├── public/               # Static assets
├── src/
│   ├── components/       # Reusable UI components (ChatBox, MessageList, etc.)
│   ├── App.tsx           # Root component
│   ├── main.tsx          # Vite/React app entry
│   └── index.css         # Global styles
├── .env                  # Environment variables
├── tailwind.config.cjs   # Tailwind configuration
└── vite.config.ts        # Vite configuration
```