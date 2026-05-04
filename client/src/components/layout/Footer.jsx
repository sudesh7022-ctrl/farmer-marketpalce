import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full py-12 px-6 mt-auto bg-surface-container-low">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div className="space-y-4">
          <span className="text-lg font-bold text-primary block font-headline">Agro</span>
          <p className="text-on-surface-variant font-body text-sm tracking-wide leading-relaxed">
            Cultivating a direct future for agriculture. Connecting earth's finest growers with conscious consumers globally.
          </p>
        </div>
        <div className="flex flex-col gap-3 font-body text-sm tracking-wide">
          <span className="font-bold text-primary mb-2 font-headline">Marketplace</span>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-medium" to="#">How it Works</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-medium" to="/farmer/register">Sell Your Produce</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-medium" to="/sustainability">Sustainability</Link>
        </div>
        <div className="flex flex-col gap-3 font-body text-sm tracking-wide">
          <span className="font-bold text-primary mb-2 font-headline">Support</span>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-medium" to="#">Privacy Policy</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-medium" to="/support">Contact Support</Link>
          <div className="flex gap-4 mt-4">
            <span className="material-symbols-outlined text-primary" data-icon="rss_feed">rss_feed</span>
            <span className="material-symbols-outlined text-primary" data-icon="public">public</span>
            <span className="material-symbols-outlined text-primary" data-icon="groups">groups</span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-outline-variant text-center">
        <p className="text-on-surface-variant font-body text-sm tracking-wide">
          © {new Date().getFullYear()} Agro Marketplace
        </p>
      </div>
    </footer>
  );
};

export default Footer;
