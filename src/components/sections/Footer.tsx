import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Globe,
  Mail,
  MapPin,
} from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      localStorage.setItem("contact_email", email.trim());
      navigate("/contact");
    }
  };

  const pageLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Service", to: "/service" },
    { name: "Products", to: "/products" },
    { name: "Contact", to: "/contact" },
  ];

  const services = [
    "AI Crop Monitoring",
    "IoT Sensor Networks",
    "Satellite Imagery",
    "Precision Agriculture",
    "Data Analytics",
  ];

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-[30px] pt-[10vh] pb-[5vh]">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-start gap-1 mb-5">
              <h2 className="text-4xl font-medium tracking-tight text-white">
                Farmeso
              </h2>
              <span className="text-[10px] uppercase leading-tight text-gray-400 mt-4">
                The Part of <br /> Innovation
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-sm">
              Empowering farmers worldwide with intelligent technology that
              increases yield, reduces waste, and promotes environmental
              stewardship.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Globe].map((Icon, i) => (
                <div
                  key={i}
                  className="h-9 w-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer group"
                >
                  <Icon className="h-3.5 w-3.5 text-white group-hover:text-black transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-medium text-base mb-6 text-gray-400">
              What We Offer
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-gray-300 text-sm font-medium">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <h3 className="font-medium text-base mb-6 text-gray-400">Pages</h3>
            <ul className="space-y-3">
              {pageLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-medium text-base mb-6 text-gray-400">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-gray-500 mt-0.5 shrink-0" />
                <span className="text-gray-300 text-sm font-medium">
                  hello@farmeso.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gray-500 mt-0.5 shrink-0" />
                <span className="text-gray-300 text-sm font-medium">
                  San Francisco, CA
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter + Legal + Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex-1 max-w-md">
            <form onSubmit={handleEmailSubmit} className="relative w-full lg:w-1/2">
              <Input
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border border-white/10 rounded-full py-5 pr-14 text-sm text-white placeholder:text-gray-600 focus-visible:ring-0 focus-visible:border-white/30 w-full"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1.5 top-1.5 h-8 w-8 rounded-full bg-white hover:bg-gray-200 text-black"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </form>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-gray-600 hover:text-gray-400 transition-colors text-xs"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-gray-400 transition-colors text-xs"
            >
              Terms
            </a>
          </div>
          <div className="text-gray-600 text-xs">
            &copy; {CURRENT_YEAR} Farmeso. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
