import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-200 p-4">
      <h2 className="text-lg font-semibold">TestTitans</h2>
      <nav className="mt-4">
        <ul>
          <li>
            <a href="#services" className="block py-2 text-gray-700 hover:bg-gray-300 rounded">
              Services
            </a>
          </li>
          <li>
            <a href="#features" className="block py-2 text-gray-700 hover:bg-gray-300 rounded">
              Features
            </a>
          </li>
          <li>
            <a href="#contact" className="block py-2 text-gray-700 hover:bg-gray-300 rounded">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;