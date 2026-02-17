import React from 'react';
import Button from '../ui/Button';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-r from-yellow-400 via-orange-400 to-orange-500">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          {/* Text Content */}
          <div className="md:w-1/2 text-white mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              The Finest Mangoes <br />
              <span className="text-blue-900">Delivered to You</span>
            </h1>
            <p className="text-lg md:text-xl mb-6 max-w-lg">
              Experience the juiciest, freshest mangoes from farms across the country. 
              From Alphonso to Kesar, we've got all your favorite varieties.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                variant="secondary" 
                size="lg"
                className="shadow-lg"
              >
                Shop Now <ArrowRight size={18} className="ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="bg-white/20 backdrop-blur-sm border-white hover:bg-white/30 text-white"
              >
                Explore Varieties
              </Button>
            </div>
          </div>
          
          {/* Image */}
          <div className="md:w-1/2 relative">
            <div className="relative z-10 transform transition-transform duration-500 hover:scale-105">
              <img 
                src="https://images.pexels.com/photos/2363345/pexels-photo-2363345.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Fresh Mangoes" 
                className="rounded-lg shadow-2xl"
              />
              
              {/* Badge */}
              <div className="absolute -top-6 -right-6 bg-blue-600 text-white rounded-full p-4 shadow-lg transform rotate-12">
                <div className="text-center">
                  <p className="text-xs font-bold">SEASONAL</p>
                  <p className="text-xl font-bold">30% OFF</p>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute top-1/4 -left-8 w-16 h-16 bg-yellow-300 rounded-full opacity-70"></div>
            <div className="absolute bottom-1/3 -right-8 w-12 h-12 bg-orange-300 rounded-full opacity-70"></div>
          </div>
        </div>
      </div>
      
      {/* Wave shape */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120">
          <path fill="#fff" fillOpacity="1" d="M0,96L80,85.3C160,75,320,53,480,53.3C640,53,800,75,960,80C1120,85,1280,75,1360,69.3L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;