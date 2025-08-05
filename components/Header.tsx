import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-surface shadow-md">
      <div className="container mx-auto px-4 py-2 flex items-center">
        <img 
            src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" 
            alt="HERE AND NOW AI Logo" 
            className="h-14"
        />
      </div>
    </header>
  );
};

export default Header;