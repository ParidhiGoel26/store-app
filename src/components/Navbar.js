import { useState, useEffect } from "react";

function Navbar({ setSearch }) {
  const [input, setInput] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(input);
    }, 500);

    return () => clearTimeout(timer);
  }, [input]);

  return (
    <nav className="navbar navbar-expand-lg px-4 colorful-navbar">
      <h4 className="text-white fw-bold">🛍️ ShopZone</h4>

      <input
        type="text"
        placeholder="Search amazing products..."
        className="form-control w-50 ms-auto"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </nav>
  );
}

export default Navbar;