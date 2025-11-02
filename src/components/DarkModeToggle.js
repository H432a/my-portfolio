import React from "react";

function DarkModeToggle({ darkMode, toggleDarkMode }) {
  return (
    <button className="dark-mode-toggle" onClick={toggleDarkMode}>
      {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

export default DarkModeToggle;
