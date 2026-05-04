import React from 'react';

const Sustainability = () => {
  return (
    <div className="pt-32 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-black text-primary mb-8 font-headline">Sustainability Commitment</h1>
        <div className="bg-surface-container rounded-2xl p-12 text-left space-y-6 font-body">
          <p className="text-xl leading-relaxed">
            At Agro, sustainability isn't just a buzzword—it's how we grow. We focus on shortening the supply chain, which directly reduces carbon emissions from transport.
          </p>
          <h2 className="text-2xl font-bold text-primary pt-4 font-headline">Our Core Pillars</h2>
          <ul className="list-disc pl-6 space-y-4">
            <li><strong>Zero Middlemen:</strong> Ensuring 100% of the value goes back to the soil and the farmer.</li>
            <li><strong>Organic Standards:</strong> We prioritize growers who use regenerative agricultural practices.</li>
            <li><strong>Reduced Waste:</strong> Direct-to-consumer delivery means less food sitting in warehouses or being discarded.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sustainability;
