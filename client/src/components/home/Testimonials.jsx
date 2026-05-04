import React from 'react';

const Testimonials = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative rounded-xl overflow-hidden aspect-video lg:aspect-square">
          <img 
            alt="Farmer in field" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKwRUgDg8MXEonR7rwO6iOQG936gmQ9JdCe5cogQCENNVMlJDlKOupo3GnKk8a0M6fSMHCjG3ZskyE4LNDHLkCV_He8Q0YLsFkcaMzbzh41l9Zx0aclQm1LR76Bz0iNWn3-Rmwewb1X4oGCQrXDEpBQ3H3iWREfcOb_Y13j64SJ2pI8NWSjitz_0GJ_8won9zYxc_kcFg0DdAFht-IUrwbZQVbdfl--lyv2GQ6En-q2_RqfqRJVB1LmFY7RvVWN6Wo9XJs4MlDPu0" 
          />
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
            <p className="text-2xl font-light italic mb-4 font-body">"Agro increased our farm income by 40% by cutting out wholesale agents. Our customers finally know our name."</p>
            <span className="font-bold font-headline">Ananya Sharma</span>
            <span className="block text-sm opacity-80 text-secondary-fixed font-body">Green Valley Organics</span>
          </div>
        </div>
        <div className="space-y-12">
          <h2 className="text-5xl font-black text-primary leading-tight font-headline">Roots of Trust in Every Community</h2>
          <div className="grid grid-cols-1 gap-8">
            <div className="bg-surface-container-low p-8 rounded-lg border-l-4 border-primary">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="material-symbols-outlined text-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="text-on-surface mb-4 font-body">"The quality of the tomatoes we received was restaurant-grade. You can taste the difference when it's picked same-day."</p>
              <span className="font-bold text-primary font-headline">— David Chen, Home Cook</span>
            </div>
            <div className="bg-surface-container-low p-8 rounded-lg border-l-4 border-secondary">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="material-symbols-outlined text-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="text-on-surface mb-4 font-body">"Transparent pricing is a game changer. I love seeing exactly what the farmer gets versus what I pay."</p>
              <span className="font-bold text-primary font-headline">— Sarah Miller, Sustainability Advocate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
