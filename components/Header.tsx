import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center w-full">
      <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500 mb-2">
        时空融合器
      </h1>
      <p className="text-slate-400 text-lg">一键穿梭，缔造传奇。</p>
    </header>
  );
};

export default Header;