import React from "react";
import { PieChart, Shield, Headphones, Wallet, ArrowRightLeft, Folder } from "lucide-react";

const features = [
  {
    icon: <Folder className="text-pink-500 w-10 h-10 mb-3" />,
    title: "Stock Management",
    desc: "Help To Manage The Stock, Transaction History, Buy & Sell Option For The Stock, It Will Keep Updated To Your Stocks And It's History."
  },
  {
    icon: <ArrowRightLeft className="text-pink-500 w-10 h-10 mb-3" />,
    title: "Live Market Update",
    desc: "Get The Live Stock Prices Details And Buy & Sell The Same Point. You Can Check It Out Through The Website Without Using External Sources."
  },
  {
    icon: <Shield className="text-pink-500 w-10 h-10 mb-3" />,
    title: "Market Research",
    desc: "Investment Should Be Profitable So We Are Providing The Dashboard With The Chart Of Stock Market Prediction And Live Update."
  },
  {
    icon: <Wallet className="text-pink-500 w-10 h-10 mb-3" />,
    title: "Portfolio",
    desc: "It Will Contain The User Stocks And Where Invested So That It Will Be Easy For Him To Invest Again In The Same Company Or Stock."
  },
  {
    icon: <Folder className="text-pink-500 w-10 h-10 mb-3" />,
    title: "Easy Withdraw",
    desc: "Effortless Withdrawal Process Ensures Quick Access To Funds, Providing Ease And Flexibility In Managing Your Financial Transactions."
  },
  {
    icon: <Headphones className="text-pink-500 w-10 h-10 mb-3" />,
    title: "24/7 Support",
    desc: "Round-The-Clock Assistance Ensures Reliable Support Anytime, Offering Peace Of Mind And Guidance Whenever You Need It Most."
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#111] text-white flex flex-col">
    

      {/* Features Grid */}
      <main className="flex-1 px-6 py-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((item, index) => (
          <div key={index} className="bg-[#1f1f1f] p-6 rounded-2xl shadow-md text-center hover:scale-[1.02] transition-transform">
            {item.icon}
            <h3 className="text-lg font-bold mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm">{item.desc}</p>
          </div>
        ))}
      </main>
    </div>
  );
}
