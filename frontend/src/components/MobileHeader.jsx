import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';

const MobileHeader = ({ title, showBack = false, showSearch = false, rightContent = null, bgColor = 'bg-white' }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className={`sticky top-0 z-50 ${bgColor} border-b shadow-sm`}>
      <div className="flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-3 flex-1">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          <h1 className="text-lg font-bold truncate">{title}</h1>
        </div>
        {showSearch && (
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search className="w-6 h-6" />
          </button>
        )}
        {rightContent && <div>{rightContent}</div>}
      </div>
    </header>
  );
};

export default MobileHeader;
