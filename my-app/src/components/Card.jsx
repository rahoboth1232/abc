import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StockCard({ name, symbol, price, change, positive }) {
  return (
    <div className="flex cursor-pointer items-center justify-center p-4">
      {/* Outer wrapper */}
      <div className="relative flex w-full max-w-[300px] flex-col items-start justify-between rounded-xl  p-5 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
        
        {/* New Tag */}
        <span className="absolute right-2 top-2 rounded-full bg-green-600 px-3 py-1 text-[10px] font-semibold text-white">
          NEW
        </span>

        {/* Stock Symbol & Name */}
        <div>
          <h2 className="text-lg font-bold">{symbol}</h2>
          <p className="text-sm text-blue-200">{name}</p>
        </div>

        {/* Price Section */}
        <div className="mt-4 flex w-full items-center justify-between">
          <h3 className="text-2xl font-semibold"></h3>

          <div
            className={`flex items-center gap-1 text-sm font-medium ${
              positive ? "text-green-400" : "text-red-400"
            }`}
          >
            {positive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            {positive ? "+" : ""}
            {change}%
          </div>
        </div>

      
        <button className="mt-6 w-full rounded-lg bg-white px-4 py-2 text-blue-700 font-semibold hover:bg-blue-100 transition-all">
          View Details
        </button>
      </div>
    </div>
  );
}
