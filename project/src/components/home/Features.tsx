import React from 'react';
import { Truck, Package, Shield, Leaf } from 'lucide-react';

const features = [
  {
    id: 1,
    icon: <Truck size={36} className="text-blue-600" />,
    title: 'Fast Delivery',
    description: 'Our logistics network ensures your mangoes reach you in 2-3 days, keeping them fresh and juicy.'
  },
  {
    id: 2,
    icon: <Package size={36} className="text-orange-500" />,
    title: 'Premium Packaging',
    description: 'Custom designed packaging to protect the mangoes from damage during transit.'
  },
  {
    id: 3,
    icon: <Shield size={36} className="text-green-600" />,
    title: 'Quality Guarantee',
    description: 'We guarantee the quality of our mangoes. Not satisfied? Get a full refund.'
  },
  {
    id: 4,
    icon: <Leaf size={36} className="text-yellow-600" />,
    title: 'Farm Fresh',
    description: 'Direct from farms to your doorstep, ensuring maximum freshness and taste.'
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose MangoMart?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We pride ourselves on delivering the best mango experience possible. Here's what sets us apart.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="bg-gray-50 p-6 rounded-lg text-center transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;