import React from "react";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#fff] text-[#1e1e1e] pt-14 pb-6 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Logo + tagline */}
        <div>
          <h2 className="text-3xl font-bold mb-3">Mr Paws</h2>
          <p className="text-sm text-[#1e1e1e]">
            Your pet's second-best friend (after you!). We provide top-notch care, grooming, food & more.
          </p>
          <div className="flex gap-4 mt-4">
            <FaInstagram className="hover:text-[#f9b87e] cursor-pointer" />
            <FaFacebookF className="hover:text-[#f9b87e] cursor-pointer" />
            <FaTwitter className="hover:text-[#f9b87e] cursor-pointer" />
            <FaYoutube className="hover:text-[#f9b87e] cursor-pointer" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-[#1e1e1e] text-sm">
            <li><a href="/">Home</a></li>
            <li><a href="/">Services</a></li>
            <li><a href="/">About Us</a></li>
            <li><a href="/">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Our Services</h3>
          <ul className="space-y-2 text-[#1e1e1e] text-sm">
            <li>Pet Grooming</li>
            <li>Vet Consultation</li>
            <li>Pet Food & Accessories</li>
            <li>Training & Boarding</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <ul className="text-[#1e1e1e] text-sm space-y-2">
            <li>Email: mr.pawsindia@gmail.com</li>
            <li>Phone: <a href="tel:+917993479696">+91 7993479696</a></li>

            <li>Hours: Mon - Sun, 10AM - 10PM</li>
            <li>Location: shop No:3, Road No:5, Plot No: 3-68, Ayyappa Society, Chanda Naik Nagar, Madhapur, Hyderabad, Telangana 500081</li>
            <li>Google Map: 
  <a href="https://share.google/ka0R52FQp3HT2WToI" target="_blank" rel="noopener noreferrer">
    Click here
  </a>
</li>

          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1e1e1e] mt-12 pt-4 text-center text-[#1e1e1e] text-sm">
         @copyright developed by Orumpati sai programmers | All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
