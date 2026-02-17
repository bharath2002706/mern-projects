import React from 'react';

function SeasonalPage() {
  const seasonalMangoes = [
    {
      name: 'Alphonso (Hapus)',
      season: 'Mar–Jun',
      benefits: [
        'Rich in β‑carotene, vitamins A & C',
        'High dietary fiber & digestive enzymes',
        'Powerful antioxidants: mangiferin, polyphenols',
      ],
      availability: 'Konkan (Ratnagiri/Devgad), India',
    },
    {
      name: 'Ataulfo (Honey/Champagne)',
      season: 'Mar–Aug',
      benefits: [
        'Very high vitamin C (≈187% DV per 100 g)',
        'Polyphenols → antioxidant & heart support',
      ],
      availability: 'Soconusco, Mexico (popular in US/Canada)',
    },
    {
      name: 'Raspuri (Pairi)',
      season: 'May–Jun',
      benefits: ['Vitamins A & C, antioxidants → gut, skin & eye support'],
      availability: 'Karnataka, India',
    },
    {
      name: 'Kesar (Gir Kesar)',
      season: 'Apr–May',
      benefits: ['Vitamins A, C, E, B6 & antioxidants → skin & immunity'],
      availability: 'Gujarat, India',
    },
    {
      name: 'Dasheri',
      season: 'Jun–Jul',
      benefits: ['Fiber, vitamin C, zinc, vitamin E & iron → digestion & immunity'],
      availability: 'Uttar Pradesh, India',
    },
    {
      name: 'Himsagar',
      season: 'May–Jun',
      benefits: ['Vitamin A-rich, fiberless pulp → skin, eyes & easy digestion'],
      availability: 'West Bengal & Bangladesh',
    },
  ];
  return (
    <div
      className="min-h-screen bg-gray-100 bg-cover bg-center"
      style={{
        backgroundImage: `url('https://cdn.pixabay.com/photo/2016/03/05/19/02/mango-1238253_1280.jpg')`,
      }}
    >
      <div className="p-4 max-w-3xl mx-auto bg-white bg-opacity-90 mt-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-orange-600 mb-4">
          🍋 Seasonal Mango Picks
        </h2>
        <table className="w-full border-collapse mb-8">
          <thead>
            <tr>
              <th className="border px-2 py-1">Variety</th>
              <th className="border px-2 py-1">Season</th>
              <th className="border px-2 py-1">Health Benefits</th>
              <th className="border px-2 py-1">Availability</th>
            </tr>
          </thead>
          <tbody>
            {seasonalMangoes.map((mango, mIdx) => (
              <tr key={`${mango.name}-${mIdx}`}>
                <td className="border px-2 py-1 font-medium">{mango.name}</td>
                <td className="border px-2 py-1">{mango.season}</td>
                <td className="border px-2 py-1">
                  <ul className="list-disc list-inside space-y-1">
                    {mango.benefits.map((benefit, bIdx) => (
                      <li key={bIdx}>{benefit}</li>
                    ))}
                  </ul>
                </td>
                <td className="border px-2 py-1">{mango.availability}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SeasonalPage;
