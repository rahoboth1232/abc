import { memo } from 'react';

const Header = () => {
  return (
    <div>
      
 <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-40">
      <section className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="text-xl font-semibold text-gray-900 inline-flex items-center gap-2">
          <i className="fa-solid fa-money-bill-trend-up text-indigo-600"></i>
          <span>E-stock</span>
        </a>
        <a href="#download" className="btn inline-flex items-center justify-center px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors text-sm">Download app</a>
      </section>
    </header>

    </div>
  );
};

export default memo(Header);