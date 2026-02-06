import Link from "next/link";
import { Sun, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sun className="w-8 h-8 text-orange-500" />
              <span className="text-2xl font-bold text-white">SolarPro</span>
            </div>
            <p className="text-sm mb-4">
              Leading the way in sustainable solar energy solutions for homes and businesses.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-orange-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-orange-500 transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-orange-500 transition-colors">Services</Link></li>
              <li><Link href="/products" className="hover:text-orange-500 transition-colors">Products</Link></li>
              <li><Link href="/calculator" className="hover:text-orange-500 transition-colors">Calculator</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="hover:text-orange-500 transition-colors">Residential Solar</Link></li>
              <li><Link href="/services" className="hover:text-orange-500 transition-colors">Commercial Solar</Link></li>
              <li><Link href="/services" className="hover:text-orange-500 transition-colors">Housing Society</Link></li>
              <li><Link href="/services" className="hover:text-orange-500 transition-colors">Maintenance</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-1" />
                <span className="text-sm">123 Solar Street, Green City, 400001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-orange-500" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-orange-500" />
                <span className="text-sm">info@solarpro.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} SolarPro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
