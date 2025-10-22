import React from "react";
import { Mail, Phone, Youtube, Instagram, MessageCircle, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-white pt-20 pb-10">
      {/* Subscribe Section */}
      <div className="text-center mb-10">
        <p className="text-gray-400 max-w-2xl mx-auto mb-6">
          "Stay informed with our latest news section, providing updates on market trends,
          economic insights, and investment opportunities in real-time."
        </p>
        <div className="flex justify-center items-center gap-3 flex-wrap">
          <input
            type="text"
            placeholder="YOUR NAME"
            className="bg-[#1b1b1b] px-4 py-3 rounded-md text-sm outline-none w-56"
          />
          <input
            type="email"
            placeholder="YOUR EMAIL"
            className="bg-[#1b1b1b] px-4 py-3 rounded-md text-sm outline-none w-56"
          />
          <button className="bg-gradient-to-r from-pink-500 to-orange-500 px-6 py-3 rounded-md font-semibold">
            Subscribe
          </button>
        </div>
      </div>

      {/* Links Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-20 md:px-20 pb-10 border-t border-gray-700 pt-20">
        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-[1.6rem] mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-[1.2rem]">
            <li>› Home</li>
            <li>› About</li>
            <li>› Download</li>
            <li>› Pricing</li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="font-semibold text-[1.6rem] mb-3">Useful Links</h3>
          <ul className="space-y-1 text-gray-400 text-[1.2rem]">
            <li>› FAQ</li>
            <li>› Login / Register</li>
            <li>› Privacy Policy</li>
            <li>› Terms and Conditions</li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="font-semibold text-[1.6rem] mb-3">Contact Us</h3>
          <ul className="space-y-1 text-gray-400 text-[1.2rem]">
            <li className="flex items-center gap-1">
              <Phone className="w-4 h-4 text-orange-500" /> +91 7447525103
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-orange-500" /> +91 7447525103
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange-500" />
              <a href="mailto:Dipaksk11@gmail.com" className="hover:text-white">
                Dipaksk11@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="font-semibold text-[1.6rem] mb-3">Follow Us</h3>
          <ul className="space-y-2 text-gray-400 text-[1.2rem]" >
            <li className="flex items-center gap-2">
              <Youtube className="w-4 h-4 text-red-500" /> Youtube
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="w-4 h-4 text-pink-500" /> Instagram
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-green-500" /> Whatsapp
            </li>
            <li className="flex items-center gap-2">
              <Github className="w-4 h-4 text-gray-300" /> Github
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center text-gray-400 py-10 text-xl">
        Created by <span className="text-orange-500">Ashu</span> | All Rights Reserved
      </div>

  
    </footer>
  );
};

export default Footer;
