import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-[870px] flex items-center px-6 md:px-12 py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Organic farm landscape" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwqNofInpT6O8wA3RltbrBVM_nCPGX6Win9qrWQRXTUzUSWhTnugS_HCNzPqBWJdJ0MUnxKWB0c2KMmuaNV-F1l0rD49RNmcHpcikUYDj-ma4kmqxPpeZO7S9hZKyWZRKAYDUUSVTnkY5mh9rjd4_a3UqUMojSO3L6BDAot2cdP41-6PX1DirVNNWz_VBqln4j9bkGoCTIwisQnPezk2e8Udwj5JWjuZQKeO9_lBg1fC4_ouEaq_c88lFFVsKZTEfAJ2amy8YfO-8" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/60 to-transparent"></div>
      </div>
      <div className="relative z-10 max-w-3xl">
        <span className="inline-block bg-primary-fixed text-on-primary-fixed px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-6">Direct from the source</span>
        <h1 className="text-6xl md:text-8xl font-black text-primary leading-[0.9] tracking-tight mb-8 font-headline">Fresh from Farm to Your Home</h1>
        <p className="text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed font-body">By-passing traditional middlemen to bring you the highest quality organic produce at prices that support local growers directly.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/marketplace" className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-10 py-5 rounded-lg text-lg font-bold shadow-xl hover:shadow-primary/20 transition-all active:scale-95 text-center">
            Shop Now
          </Link>
          <Link to="/farmer/register" className="bg-surface-container-highest text-on-surface px-10 py-5 rounded-lg text-lg font-bold hover:bg-surface-container-high transition-all active:scale-95 text-center">
            Sell Your Produce
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
