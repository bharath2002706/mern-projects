import React from 'react';

const mangoVarieties = [
  {
    name: 'Alphonso (Hapus)',
    image: 'https://images.pexels.com/photos/918643/pexels-photo-918643.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Known as the "King of Mangoes," Alphonso is prized for its rich flavor and vibrant color.',
  },
  {
    name: 'Kesar',
    image: 'https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'The "Queen of Mangoes," Kesar is famous for its bright orange pulp and sweet taste.',
  },
  {
    name: 'Dasheri',
    image: 'https://images.pexels.com/photos/2363345/pexels-photo-2363345.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Originating from Uttar Pradesh, Dasheri mangoes are known for their sweet and aromatic flavor.',
  },
  {
    name: 'Langra',
    image: 'https://images.pexels.com/photos/2294471/pexels-photo-2294471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Langra mangoes have a unique taste and are predominantly grown in Northern India.',
  },
  {
    name: 'Totapuri',
    image: 'https://images.pexels.com/photos/4022099/pexels-photo-4022099.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Recognizable by its parrot-beak shape, Totapuri is commonly used in pickles and salads.',
  },
  {
    name: 'Banganapalli',
    image: 'https://images.pexels.com/photos/39303/mango-tropical-fruit-juicy-sweet-39303.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Also known as Safeda, this variety is large, sweet, and fiberless, originating from Andhra Pradesh.',
  },
  {
    name: 'Himsagar',
    image: 'https://images.pexels.com/photos/4327231/pexels-photo-4327231.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'A popular variety from West Bengal, Himsagar is known for its juicy and fiberless pulp.',
  },
  {
    name: 'Neelam',
    image: 'https://images.pexels.com/photos/3987349/pexels-photo-3987349.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Neelam mangoes are small to medium-sized with a distinct aroma and flavor.',
  },
  {
    name: 'Raspuri',
    image: 'https://images.pexels.com/photos/2282170/pexels-photo-2282170.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Predominantly grown in Karnataka, Raspuri mangoes are juicy with a sweet-tart taste.',
  },
  {
    name: 'Amrapali',
    image: 'https://images.pexels.com/photos/2282170/pexels-photo-2282170.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'A hybrid variety, Amrapali is known for its deep red flesh and long shelf life.',
  },
];

function AllMangoesPage() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold text-orange-600">All Mangoes</h2>
      <p className="text-gray-700 mt-2">A full collection of all mango types.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {mangoVarieties.map((mango) => (
          <div key={mango.name} className="border rounded-lg p-4 shadow hover:shadow-md transition">
            <img
              src={mango.image}
              alt={mango.name}
              className="w-full h-48 object-cover rounded-md"
            />
            <h3 className="mt-2 text-lg font-bold text-orange-700">{mango.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{mango.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllMangoesPage;
