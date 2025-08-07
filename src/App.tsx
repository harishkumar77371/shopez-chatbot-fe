import ChatBox from "../components/ChatBox";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 font-sans">
      {/* Navbar */}
      <header className="bg-white shadow-md py-4 px-8 flex items-center justify-between sticky top-0 z-50">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-700 tracking-tight">
          ShopEZ <span className="text-xl">🛍️</span>
        </div>

        {/* Nav Links */}
        <nav>
          <ul className="flex gap-6 text-gray-700 text-sm font-medium">
            <li className="hover:text-blue-600 cursor-pointer transition-colors duration-200">
              Home
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors duration-200">
              Orders
            </li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors duration-200">
              Support
            </li>
          </ul>
        </nav>
      </header>

      {/* Main Chat Area */}
      <main className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
        <ChatBox />
      </main>
    </div>
  );
}

export default App;