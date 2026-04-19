let properties = [
  {
    id:1, title:'Luxury Penthouse', location:'Al Majaz, Sharjah', type:'Apartment', status:'For Sale', price:'AED 2,800,000', beds:4, baths:4, area:'3,200 sqft',
    image:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    gallery:[
      { url:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', caption:'Living Room' },
      { url:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', caption:'Kitchen' },
      { url:'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80', caption:'Master Bedroom' },
      { url:'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80', caption:'Bathroom' },
      { url:'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=800&q=80', caption:'Rooftop Terrace' }
    ],
    description:'Stunning penthouse with panoramic views of Khalid Lagoon. Features premium Italian marble floors, floor-to-ceiling windows, and a private rooftop terrace.',
    amenities:['Rooftop Terrace','Gym Access','Concierge','Covered Parking','Swimming Pool'], featured:true, createdAt:new Date('2024-01-10')
  },
  {
    id:2, title:'Modern Villa', location:'Al Zahia, Sharjah', type:'Villa', status:'For Sale', price:'AED 4,500,000', beds:5, baths:5, area:'5,800 sqft',
    image:'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
    gallery:[
      { url:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80', caption:'Open Plan Living' },
      { url:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', caption:'Designer Kitchen' },
      { url:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80', caption:'Master Suite' },
      { url:'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80', caption:'Swimming Pool' },
      { url:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', caption:'Garden' }
    ],
    description:'Magnificent standalone villa in the prestigious Al Zahia community. Open-plan living, designer kitchen, landscaped garden with private pool.',
    amenities:['Private Pool','Garden',"Maid's Room",'Smart Home'], featured:true, createdAt:new Date('2024-01-15')
  },
  {
    id:3, title:'Waterfront Apartment', location:'Corniche Al Buhaira, Sharjah', type:'Apartment', status:'For Rent', price:'AED 95,000 / year', beds:2, baths:2, area:'1,450 sqft',
    image:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    gallery:[
      { url:'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80', caption:'Living Area' },
      { url:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', caption:'Kitchen' },
      { url:'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80', caption:'Bedroom' },
      { url:'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&q=80', caption:'Lagoon View' }
    ],
    description:'Elegant 2-bedroom apartment directly on the Corniche. Breathtaking lagoon views from every room.',
    amenities:['Lagoon View','Balcony','Gym','Parking','Security'], featured:true, createdAt:new Date('2024-02-01')
  },
  {
    id:4, title:'Executive Townhouse', location:'Muwaileh, Sharjah', type:'Townhouse', status:'For Sale', price:'AED 1,950,000', beds:3, baths:3, area:'2,600 sqft',
    image:'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    gallery:[
      { url:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80', caption:'Living Room' },
      { url:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', caption:'Kitchen' },
      { url:'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80', caption:'Courtyard' }
    ],
    description:'Contemporary townhouse in a family-friendly gated community. Spacious living areas, private courtyard, and a rooftop terrace.',
    amenities:['Courtyard','Rooftop','Community Pool','Kids Play Area'], featured:false, createdAt:new Date('2024-02-10')
  },
  {
    id:5, title:'Studio in Al Nahda', location:'Al Nahda, Sharjah', type:'Apartment', status:'For Rent', price:'AED 32,000 / year', beds:0, baths:1, area:'520 sqft',
    image:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    gallery:[
      { url:'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80', caption:'Studio Space' },
      { url:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', caption:'Kitchenette' }
    ],
    description:'Well-maintained furnished studio ideal for young professionals. Fully equipped kitchen, high-speed internet ready.',
    amenities:['Furnished','Internet Ready','Security','Parking'], featured:false, createdAt:new Date('2024-02-20')
  },
  {
    id:6, title:'Commercial Office Space', location:'Al Khan, Sharjah', type:'Commercial', status:'For Rent', price:'AED 120,000 / year', beds:null, baths:2, area:'2,100 sqft',
    image:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    gallery:[
      { url:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80', caption:'Open Plan Office' },
      { url:'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80', caption:'Meeting Room' },
      { url:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80', caption:'Reception' }
    ],
    description:'Premium Grade-A office space in a prestigious Al Khan tower. Open floor plan with sea views.',
    amenities:['Sea View','Meeting Rooms','Reception','Parking','Fiber Internet'], featured:false, createdAt:new Date('2024-03-01')
  }
];
let nextId = 7;

module.exports = {
  getAll: () => [...properties],
  getFeatured: () => properties.filter(p => p.featured),
  getById: (id) => properties.find(p => p.id === parseInt(id)),
  create: (data) => {
    const p = {
      ...data, id: nextId++, createdAt: new Date(), featured: !!data.featured,
      beds: (data.beds !== '' && data.beds != null) ? parseInt(data.beds) : null,
      baths: parseInt(data.baths),
      amenities: data.amenities ? data.amenities.split(',').map(a => a.trim()).filter(Boolean) : [],
      gallery: data.gallery || []
    };
    properties.push(p);
    return p;
  },
  update: (id, data) => {
    const idx = properties.findIndex(p => p.id === parseInt(id));
    if (idx === -1) return null;
    properties[idx] = {
      ...properties[idx], ...data, id: parseInt(id), featured: !!data.featured,
      beds: (data.beds !== '' && data.beds != null) ? parseInt(data.beds) : null,
      baths: parseInt(data.baths),
      amenities: data.amenities ? data.amenities.split(',').map(a => a.trim()).filter(Boolean) : [],
      gallery: data.gallery !== undefined ? data.gallery : (properties[idx].gallery || [])
    };
    return properties[idx];
  },
  delete: (id) => {
    const idx = properties.findIndex(p => p.id === parseInt(id));
    if (idx === -1) return false;
    properties.splice(idx, 1);
    return true;
  },
  getStats: () => ({
    total: properties.length,
    forSale: properties.filter(p => p.status === 'For Sale').length,
    forRent: properties.filter(p => p.status === 'For Rent').length,
    featured: properties.filter(p => p.featured).length
  })
};
