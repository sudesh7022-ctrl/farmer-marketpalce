import React from 'react';

const HowItWorks = () => {
  return (
    <section className="py-24 bg-surface-container-low px-6">
      <div className="max-w-6xl mx-auto text-center mb-20">
        <h2 className="text-4xl font-black text-primary mb-4 font-headline">Transparent Direct Trade</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto font-body">We've built a bridge between the soil and your table. No intermediaries, no hidden costs.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto relative">
        {/* Step 1 */}
        <div className="flex flex-col items-center group">
          <div className="w-24 h-24 bg-surface-container-highest rounded-full flex items-center justify-center mb-8 group-hover:bg-primary-fixed transition-colors">
            <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>agriculture</span>
          </div>
          <h3 className="text-2xl font-bold text-primary mb-4 font-headline">Farmer lists</h3>
          <p className="text-on-surface-variant text-center font-body">Growers list their harvest directly from the field with real-time pricing and quality logs.</p>
        </div>
        {/* Step 2 */}
        <div className="flex flex-col items-center group">
          <div className="w-24 h-24 bg-surface-container-highest rounded-full flex items-center justify-center mb-8 group-hover:bg-primary-fixed transition-colors">
            <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_basket</span>
          </div>
          <h3 className="text-2xl font-bold text-primary mb-4 font-headline">Consumer orders</h3>
          <p className="text-on-surface-variant text-center font-body">Browse freshly harvested produce and place orders directly with the farms of your choice.</p>
        </div>
        {/* Step 3 */}
        <div className="flex flex-col items-center group">
          <div className="w-24 h-24 bg-surface-container-highest rounded-full flex items-center justify-center mb-8 group-hover:bg-primary-fixed transition-colors">
            <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>local_shipping</span>
          </div>
          <h3 className="text-2xl font-bold text-primary mb-4 font-headline">Direct Delivery</h3>
          <p className="text-on-surface-variant text-center font-body">Our logistics partners pick up from the farm and deliver to your doorstep within 24 hours.</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
