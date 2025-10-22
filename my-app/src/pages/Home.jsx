import React, { useState, useEffect } from 'react';
import { TrendingUp, Shield, Zap, BarChart3, ArrowRight, Menu, X, ChevronDown,LineChart, PieChart, Star, Quote } from 'lucide-react';


import stock from '../data/stockData.js'
import Services from '../components/Service.jsx';
import image from '../assests/home.png'
import StockCard from '../components/Card.jsx';

export default function Home() {
  console.log(...stock)
  const marketData = [
    { symbol: 'S&P 500', value: '4,783.45', change: '+1.2%', positive: true },
    { symbol: 'NASDAQ', value: '15,095.14', change: '+2.1%', positive: true },
    { symbol: 'DOW', value: '37,248.35', change: '-0.3%', positive: false },
  ];

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast Execution',
      description: 'Execute trades in milliseconds with our cutting-edge technology platform.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Bank-Level Security',
      description: 'Your investments are protected with enterprise-grade encryption and security.'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Advanced Analytics',
      description: 'Make informed decisions with real-time market data and AI-powered insights.'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Smart Portfolio Tools',
      description: 'Optimize your portfolio with intelligent rebalancing and risk management.'
    }
  ];
  return (
    <div className=" text-white" >
      <section>
        <div>
          <div className="min-h-screen bg-[#111] text-white flex flex-col">

            
            <main className="flex-1 flex flex-col lg:flex-row items-center justify-between px-10 lg:px-24 py-10">
            
              <div className="max-w-3xl text-center lg:text-left ">
                <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
                  START YOUR TRADING JOURNEY WITH US <span className="text-yellow-400">👍</span>
                </h1>
                <p className="text-gray-400 mb-6">
                  ₹145 Crore Brokerage Saved In Just 1 Year Across 8.5 Lakh Clients
                </p>
                <button className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 font-semibold">
                  Start Trading
                </button>
              </div>

              
              <div className="mt-10 lg:mt-0 relative flex justify-center image-wrapper">
                <img
                  src={image}
                  alt="Wallet Mockup"
                  className="w-[300px] md:w-[500px] lg:w-[400px] rounded-[2rem] shadow-xl"
                />
                {/* gradient bar behind image */}

              </div>

            </main>

          </div>
          {/* landing_page_card  */}

          {/* <Services /> */}
        <div className="min-h-screen bg-black">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Everything You Need to Master the Market
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Professional-grade tools and real-time data to make informed investment decisions with confidence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <div className="group bg-gray-900 rounded-2xl p-8 shadow-sm hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 border border-gray-800">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Real-Time Market Data</h3>
            <p className="text-gray-400 leading-relaxed">
              Access live quotes, price movements, and market trends updated every second. Stay ahead with instant notifications on your watchlist.
            </p>
          </div>

          <div className="group bg-gray-900 rounded-2xl p-8 shadow-sm hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 border border-gray-800">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
              <BarChart3 className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Advanced Analytics</h3>
            <p className="text-gray-400 leading-relaxed">
              Powerful technical indicators, pattern recognition, and AI-driven insights to identify opportunities before the crowd.
            </p>
          </div>

          <div className="group bg-gray-900 rounded-2xl p-8 shadow-sm hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 border border-gray-800">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
              <LineChart className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Portfolio Tracking</h3>
            <p className="text-gray-400 leading-relaxed">
              Monitor your investments in one unified dashboard. Track performance, dividends, and allocation with elegant visualizations.
            </p>
          </div>

          <div className="group bg-gray-900 rounded-2xl p-8 shadow-sm hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 border border-gray-800">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
              <PieChart className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Smart Diversification</h3>
            <p className="text-gray-400 leading-relaxed">
              Optimize your portfolio allocation with intelligent recommendations based on your risk profile and investment goals.
            </p>
          </div>

          <div className="group bg-gray-900 rounded-2xl p-8 shadow-sm hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 border border-gray-800">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Bank-Level Security</h3>
            <p className="text-gray-400 leading-relaxed">
              Your data is protected with 256-bit encryption, two-factor authentication, and SOC 2 Type II compliance.
            </p>
          </div>

          <div className="group bg-gray-900 rounded-2xl p-8 shadow-sm hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 border border-gray-800">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Lightning Fast</h3>
            <p className="text-gray-400 leading-relaxed">
              Execute trades in milliseconds with our optimized infrastructure. Never miss an opportunity due to platform lag.
            </p>
          </div>
        </div>

        <div className="rounded-3xl p-12 md:p-16 text-center shadow-2xl" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Trusted by Over 2 Million Investors
          </h3>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto leading-relaxed opacity-90">
            Join the community of successful traders who've made smarter investment decisions with our platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-white text-black rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-transparent text-white rounded-xl font-semibold border-2 border-white hover:bg-white hover:text-black transition-all duration-200">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      <section className="bg-black py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              What Our Investors Say
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Real stories from investors who transformed their trading journey with our platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-800 hover:shadow-2xl hover:shadow-pink-500/10 transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
                  SJ
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-white">Sarah Johnson</h4>
                  <p className="text-sm text-gray-400">Day Trader</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-pink-400 fill-pink-400" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-gray-700 mb-3" />
              <p className="text-gray-300 leading-relaxed">
                The real-time analytics have completely changed how I trade. I've seen a 34% increase in my portfolio performance since switching to this platform.
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-800 hover:shadow-2xl hover:shadow-pink-500/10 transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
                  MC
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-white">Michael Chen</h4>
                  <p className="text-sm text-gray-400">Long-term Investor</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-pink-400 fill-pink-400" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-gray-700 mb-3" />
              <p className="text-gray-300 leading-relaxed">
                Finally, a platform that understands long-term investors. The portfolio diversification tools helped me optimize my retirement savings strategy.
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-800 hover:shadow-2xl hover:shadow-pink-500/10 transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
                  EP
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-white">Emma Patel</h4>
                  <p className="text-sm text-gray-400">Swing Trader</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-pink-400 fill-pink-400" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-gray-700 mb-3" />
              <p className="text-gray-300 leading-relaxed">
                The advanced analytics give me the edge I need. Pattern recognition features alone have paid for my subscription many times over.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-12 text-center pt-12 border-t border-gray-800">
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent mb-2">98%</div>
              <p className="text-gray-400 font-medium">Customer Satisfaction</p>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent mb-2">$2.4B+</div>
              <p className="text-gray-400 font-medium">Assets Under Management</p>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent mb-2">500K+</div>
              <p className="text-gray-400 font-medium">Trades Executed Daily</p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <button className="inline-flex items-center px-8 py-4 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 group" style={{background: 'linear-gradient(65deg, deeppink, coral)'}}>
              Read More Success Stories
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </section>
    </div>



        </div>
      </section>



    </div>
  );
}