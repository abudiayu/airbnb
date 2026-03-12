// Helper function to generate 5 images for each listing
const generateImages = (mainImage) => {
  const imagePool = [
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"
  ];
  return [mainImage, ...imagePool.slice(0, 4)];
};

export const featuredHotels = [
  {
    id: 101,
    title: "Boutique Hotel Le Marais",
    location: "Le Marais, Paris",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80"),
    price: 320,
    rating: 4.96,
    reviews: 187,
    isSuperhost: true,
    date: "Apr 1 – 6"
  },
  {
    id: 102,
    title: "Luxury Suite Champs-Élysées",
    location: "8th Arrondissement, Paris",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"),
    price: 450,
    rating: 4.98,
    reviews: 234,
    isSuperhost: true,
    date: "Mar 25 – 30"
  },
  {
    id: 103,
    title: "Historic Hotel Saint-Germain",
    location: "Saint-Germain-des-Prés, Paris",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"),
    price: 380,
    rating: 4.94,
    reviews: 156,
    isSuperhost: true,
    date: "Apr 10 – 15"
  },
  {
    id: 104,
    title: "Modern Hotel Montmartre",
    location: "Montmartre, Paris",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"),
    price: 290,
    rating: 4.92,
    reviews: 143,
    date: "Mar 20 – 25"
  },
  {
    id: 105,
    title: "Elegant Hotel Latin Quarter",
    location: "Latin Quarter, Paris",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80"),
    price: 340,
    rating: 4.95,
    reviews: 198,
    isSuperhost: true,
    date: "Apr 5 – 10"
  },
  {
    id: 106,
    title: "Charming Hotel Bastille",
    location: "Bastille, Paris",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80"),
    price: 310,
    rating: 4.91,
    reviews: 167,
    date: "Mar 28 – Apr 2"
  },
  {
    id: 107,
    title: "Luxury Hotel Louvre",
    location: "Louvre, Paris",
    image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80"),
    price: 520,
    rating: 4.97,
    reviews: 289,
    isSuperhost: true,
    date: "Apr 12 – 17"
  },
  {
    id: 108,
    title: "Boutique Hotel Marais",
    location: "Le Marais, Paris",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80"),
    price: 365,
    rating: 4.93,
    reviews: 201,
    isSuperhost: true,
    date: "Apr 8 – 13"
  },
  {
    id: 109,
    title: "Hotel Opera District",
    location: "Opera, Paris",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80"),
    price: 395,
    rating: 4.94,
    reviews: 178,
    date: "Apr 15 – 20"
  },
  {
    id: 110,
    title: "Eiffel Tower View Hotel",
    location: "7th Arrondissement, Paris",
    image: "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80"),
    price: 480,
    rating: 4.96,
    reviews: 267,
    isSuperhost: true,
    date: "Apr 3 – 8"
  },
  {
    id: 111,
    title: "Hotel Pigalle",
    location: "Pigalle, Paris",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80"),
    price: 295,
    rating: 4.89,
    reviews: 145,
    date: "Apr 18 – 23"
  },
  {
    id: 112,
    title: "Luxury Hotel Trocadéro",
    location: "Trocadéro, Paris",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80"),
    price: 550,
    rating: 4.98,
    reviews: 312,
    isSuperhost: true,
    date: "Apr 6 – 11"
  }
];

export const londonListings = [
  {
    id: 201,
    title: "Apartment in Mayfair",
    location: "Mayfair, London",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"),
    price: 386,
    rating: 4.88,
    reviews: 142,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 202,
    title: "Room in London Bridge",
    location: "London Bridge, London",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"),
    price: 226,
    rating: 4.96,
    reviews: 189,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 203,
    title: "Place to stay in Wandsworth",
    location: "Wandsworth, London",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"),
    price: 279,
    rating: 4.97,
    reviews: 203,
    date: "Available next month"
  },
  {
    id: 204,
    title: "Room in Churchill Gardens",
    location: "Churchill Gardens, London",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80"),
    price: 148,
    rating: 4.92,
    reviews: 156,
    date: "Available next month"
  },
  {
    id: 205,
    title: "Room in Camden Town",
    location: "Camden Town, London",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80"),
    price: 186,
    rating: 4.87,
    reviews: 178,
    date: "Available next month"
  },
  {
    id: 206,
    title: "Room in Fulham Broadway",
    location: "Fulham Broadway, London",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80"),
    price: 294,
    rating: 4.96,
    reviews: 221,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 207,
    title: "Apartment in Shoreditch",
    location: "Shoreditch, London",
    image: "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&q=80"),
    price: 312,
    rating: 4.94,
    reviews: 198,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 208,
    title: "Studio in Notting Hill",
    location: "Notting Hill, London",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80"),
    price: 268,
    rating: 4.91,
    reviews: 167,
    date: "Available next month"
  },
  {
    id: 209,
    title: "Loft in Covent Garden",
    location: "Covent Garden, London",
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80"),
    price: 345,
    rating: 4.97,
    reviews: 234,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 210,
    title: "Room in Kensington",
    location: "Kensington, London",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80"),
    price: 298,
    rating: 4.89,
    reviews: 145,
    date: "Available next month"
  },
  {
    id: 211,
    title: "Apartment in Westminster",
    location: "Westminster, London",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80"),
    price: 389,
    rating: 4.95,
    reviews: 212,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 212,
    title: "Studio in Hackney",
    location: "Hackney, London",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"),
    price: 245,
    rating: 4.88,
    reviews: 156,
    date: "Available next month"
  }
];

export const romeListings = [
  {
    id: 301,
    title: "Historic Apartment Trastevere",
    location: "Trastevere, Rome",
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80"),
    price: 280,
    rating: 4.94,
    reviews: 167,
    isSuperhost: true,
    date: "Apr 15 – 20"
  },
  {
    id: 302,
    title: "Luxury Villa Near Colosseum",
    location: "Monti, Rome",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"),
    price: 420,
    rating: 4.98,
    reviews: 234,
    isSuperhost: true,
    date: "May 1 – 6"
  },
  {
    id: 303,
    title: "Charming Studio Vatican",
    location: "Vatican City, Rome",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"),
    price: 195,
    rating: 4.89,
    reviews: 143,
    date: "Apr 20 – 25"
  },
  {
    id: 304,
    title: "Modern Loft Testaccio",
    location: "Testaccio, Rome",
    image: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=800&q=80"),
    price: 310,
    rating: 4.92,
    reviews: 189,
    date: "May 5 – 10"
  },
  {
    id: 305,
    title: "Elegant Apartment Spanish Steps",
    location: "Spanish Steps, Rome",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"),
    price: 380,
    rating: 4.96,
    reviews: 212,
    isSuperhost: true,
    date: "Apr 25 – 30"
  },
  {
    id: 306,
    title: "Cozy Room Prati",
    location: "Prati, Rome",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"),
    price: 165,
    rating: 4.88,
    reviews: 134,
    date: "May 10 – 15"
  },
  {
    id: 307,
    title: "Luxury Penthouse Parioli",
    location: "Parioli, Rome",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"),
    price: 520,
    rating: 4.97,
    reviews: 245,
    isSuperhost: true,
    date: "May 15 – 20"
  },
  {
    id: 308,
    title: "Apartment Campo de' Fiori",
    location: "Campo de' Fiori, Rome",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"),
    price: 295,
    rating: 4.91,
    reviews: 167,
    date: "Apr 18 – 23"
  },
  {
    id: 309,
    title: "Studio Piazza Navona",
    location: "Piazza Navona, Rome",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"),
    price: 340,
    rating: 4.93,
    reviews: 189,
    isSuperhost: true,
    date: "May 3 – 8"
  },
  {
    id: 310,
    title: "Villa Appia Antica",
    location: "Appia Antica, Rome",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80"),
    price: 450,
    rating: 4.95,
    reviews: 223,
    isSuperhost: true,
    date: "May 12 – 17"
  },
  {
    id: 311,
    title: "Loft Ostiense",
    location: "Ostiense, Rome",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80"),
    price: 275,
    rating: 4.89,
    reviews: 156,
    date: "Apr 28 – May 3"
  },
  {
    id: 312,
    title: "Apartment Aventino",
    location: "Aventino, Rome",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80"),
    price: 365,
    rating: 4.94,
    reviews: 198,
    isSuperhost: true,
    date: "May 8 – 13"
  }
];

export const dubaiListings = [
  {
    id: 401,
    title: "Luxury Apartment Downtown",
    location: "Downtown Dubai, Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80"),
    price: 520,
    rating: 4.97,
    reviews: 245,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 402,
    title: "Marina View Suite",
    location: "Dubai Marina, Dubai",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"),
    price: 450,
    rating: 4.95,
    reviews: 198,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 403,
    title: "Palm Jumeirah Villa",
    location: "Palm Jumeirah, Dubai",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"),
    price: 680,
    rating: 4.98,
    reviews: 312,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 404,
    title: "Modern Studio JBR",
    location: "Jumeirah Beach Residence, Dubai",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"),
    price: 380,
    rating: 4.91,
    reviews: 176,
    date: "Available next month"
  },
  {
    id: 405,
    title: "Business Bay Apartment",
    location: "Business Bay, Dubai",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"),
    price: 420,
    rating: 4.93,
    reviews: 189,
    date: "Available next month"
  },
  {
    id: 406,
    title: "Burj Khalifa View Suite",
    location: "Downtown Dubai, Dubai",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"),
    price: 590,
    rating: 4.96,
    reviews: 267,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 407,
    title: "Dubai Creek Apartment",
    location: "Dubai Creek, Dubai",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"),
    price: 395,
    rating: 4.92,
    reviews: 187,
    date: "Available next month"
  },
  {
    id: 408,
    title: "Arabian Ranches Villa",
    location: "Arabian Ranches, Dubai",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"),
    price: 720,
    rating: 4.98,
    reviews: 298,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 409,
    title: "Dubai Hills Apartment",
    location: "Dubai Hills Estate, Dubai",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"),
    price: 465,
    rating: 4.94,
    reviews: 223,
    isSuperhost: true,
    date: "Available next month"
  },
  {
    id: 410,
    title: "City Walk Studio",
    location: "City Walk, Dubai",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"),
    price: 410,
    rating: 4.90,
    reviews: 178,
    date: "Available next month"
  },
  {
    id: 411,
    title: "Dubai Sports City Flat",
    location: "Dubai Sports City, Dubai",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"),
    price: 355,
    rating: 4.87,
    reviews: 156,
    date: "Available next month"
  },
  {
    id: 412,
    title: "Jumeirah Village Villa",
    location: "Jumeirah Village, Dubai",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"),
    price: 540,
    rating: 4.95,
    reviews: 245,
    isSuperhost: true,
    date: "Available next month"
  }
];

export const budapestListings = [
  {
    id: 501,
    title: "Historic Apartment District V",
    location: "District V, Budapest",
    image: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=800&q=80"),
    price: 180,
    rating: 4.92,
    reviews: 156,
    isSuperhost: true,
    date: "Apr 20 – 25"
  },
  {
    id: 502,
    title: "Danube View Loft",
    location: "District XIII, Budapest",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"),
    price: 220,
    rating: 4.94,
    reviews: 187,
    isSuperhost: true,
    date: "May 1 – 6"
  },
  {
    id: 503,
    title: "Cozy Studio Castle District",
    location: "Castle District, Budapest",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"),
    price: 165,
    rating: 4.89,
    reviews: 134,
    date: "Apr 25 – 30"
  },
  {
    id: 504,
    title: "Modern Flat Jewish Quarter",
    location: "Jewish Quarter, Budapest",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"),
    price: 195,
    rating: 4.91,
    reviews: 167,
    date: "May 5 – 10"
  },
  {
    id: 505,
    title: "Elegant Apartment Andrássy",
    location: "Andrássy Avenue, Budapest",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"),
    price: 240,
    rating: 4.95,
    reviews: 198,
    isSuperhost: true,
    date: "Apr 28 – May 3"
  },
  {
    id: 506,
    title: "Thermal Bath View Room",
    location: "District VI, Budapest",
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80"),
    price: 210,
    rating: 4.93,
    reviews: 176,
    date: "May 8 – 13"
  },
  {
    id: 507,
    title: "Luxury Apartment Váci Street",
    location: "Váci Street, Budapest",
    image: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=800&q=80"),
    price: 285,
    rating: 4.96,
    reviews: 234,
    isSuperhost: true,
    date: "May 10 – 15"
  },
  {
    id: 508,
    title: "Penthouse Margaret Island",
    location: "Margaret Island, Budapest",
    image: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&q=80"),
    price: 320,
    rating: 4.97,
    reviews: 267,
    isSuperhost: true,
    date: "May 15 – 20"
  },
  {
    id: 509,
    title: "Studio Buda Castle",
    location: "Buda Castle, Budapest",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80"),
    price: 190,
    rating: 4.88,
    reviews: 145,
    date: "May 3 – 8"
  },
  {
    id: 510,
    title: "Apartment Heroes' Square",
    location: "Heroes' Square, Budapest",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80"),
    price: 235,
    rating: 4.92,
    reviews: 189,
    date: "May 12 – 17"
  },
  {
    id: 511,
    title: "Loft Gozsdu Court",
    location: "Gozsdu Court, Budapest",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80"),
    price: 255,
    rating: 4.94,
    reviews: 201,
    isSuperhost: true,
    date: "Apr 30 – May 5"
  },
  {
    id: 512,
    title: "Villa Gellért Hill",
    location: "Gellért Hill, Budapest",
    image: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&q=80"),
    price: 295,
    rating: 4.95,
    reviews: 223,
    isSuperhost: true,
    date: "May 18 – 23"
  }
];

export const capeTownListings = [
  {
    id: 601,
    title: "Beachfront Villa Camps Bay",
    location: "Camps Bay, Cape Town",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80"),
    price: 450,
    rating: 4.97,
    reviews: 234,
    isSuperhost: true,
    date: "May 15 – 20"
  },
  {
    id: 602,
    title: "Modern Apartment V&A Waterfront",
    location: "V&A Waterfront, Cape Town",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"),
    price: 320,
    rating: 4.94,
    reviews: 198,
    isSuperhost: true,
    date: "Jun 1 – 6"
  },
  {
    id: 603,
    title: "Sea Point Ocean View",
    location: "Sea Point, Cape Town",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"),
    price: 280,
    rating: 4.91,
    reviews: 167,
    date: "May 20 – 25"
  },
  {
    id: 604,
    title: "Table Mountain View Loft",
    location: "City Bowl, Cape Town",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"),
    price: 350,
    rating: 4.95,
    reviews: 212,
    isSuperhost: true,
    date: "Jun 5 – 10"
  },
  {
    id: 605,
    title: "Clifton Beach House",
    location: "Clifton, Cape Town",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"),
    price: 520,
    rating: 4.98,
    reviews: 289,
    isSuperhost: true,
    date: "May 25 – 30"
  },
  {
    id: 606,
    title: "Green Point Studio",
    location: "Green Point, Cape Town",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"),
    price: 240,
    rating: 4.89,
    reviews: 156,
    date: "Jun 10 – 15"
  },
  {
    id: 607,
    title: "Luxury Villa Bantry Bay",
    location: "Bantry Bay, Cape Town",
    image: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80"),
    price: 620,
    rating: 4.98,
    reviews: 312,
    isSuperhost: true,
    date: "Jun 15 – 20"
  },
  {
    id: 608,
    title: "Apartment Mouille Point",
    location: "Mouille Point, Cape Town",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"),
    price: 295,
    rating: 4.92,
    reviews: 178,
    date: "May 28 – Jun 2"
  },
  {
    id: 609,
    title: "Studio Tamboerskloof",
    location: "Tamboerskloof, Cape Town",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80"),
    price: 265,
    rating: 4.90,
    reviews: 167,
    date: "Jun 3 – 8"
  },
  {
    id: 610,
    title: "Penthouse De Waterkant",
    location: "De Waterkant, Cape Town",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80"),
    price: 385,
    rating: 4.95,
    reviews: 223,
    isSuperhost: true,
    date: "Jun 8 – 13"
  },
  {
    id: 611,
    title: "Beach House Hout Bay",
    location: "Hout Bay, Cape Town",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80"),
    price: 480,
    rating: 4.96,
    reviews: 245,
    isSuperhost: true,
    date: "Jun 12 – 17"
  },
  {
    id: 612,
    title: "Loft Gardens",
    location: "Gardens, Cape Town",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80"),
    price: 310,
    rating: 4.93,
    reviews: 189,
    date: "Jun 5 – 10"
  }
];

export const milanListings = [
  {
    id: 701,
    title: "Designer Loft Brera District",
    location: "Brera, Milan",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"),
    price: 380,
    rating: 4.96,
    reviews: 223,
    isSuperhost: true,
    date: "Apr 18 – 23"
  },
  {
    id: 702,
    title: "Modern Apartment Navigli",
    location: "Navigli, Milan",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"),
    price: 320,
    rating: 4.93,
    reviews: 189,
    isSuperhost: true,
    date: "May 2 – 7"
  },
  {
    id: 703,
    title: "Luxury Suite Duomo View",
    location: "Centro Storico, Milan",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"),
    price: 450,
    rating: 4.97,
    reviews: 267,
    isSuperhost: true,
    date: "Apr 22 – 27"
  },
  {
    id: 704,
    title: "Stylish Flat Porta Romana",
    location: "Porta Romana, Milan",
    image: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=800&q=80"),
    price: 290,
    rating: 4.91,
    reviews: 178,
    date: "May 8 – 13"
  },
  {
    id: 705,
    title: "Chic Studio Porta Venezia",
    location: "Porta Venezia, Milan",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"),
    price: 310,
    rating: 4.94,
    reviews: 201,
    date: "Apr 28 – May 3"
  },
  {
    id: 706,
    title: "Fashion District Apartment",
    location: "Quadrilatero, Milan",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"),
    price: 420,
    rating: 4.95,
    reviews: 234,
    isSuperhost: true,
    date: "May 12 – 17"
  },
  {
    id: 707,
    title: "Penthouse Corso Como",
    location: "Corso Como, Milan",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80"),
    price: 495,
    rating: 4.97,
    reviews: 278,
    isSuperhost: true,
    date: "May 15 – 20"
  },
  {
    id: 708,
    title: "Apartment Sempione",
    location: "Sempione, Milan",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80"),
    price: 335,
    rating: 4.92,
    reviews: 189,
    date: "May 5 – 10"
  },
  {
    id: 709,
    title: "Studio Isola",
    location: "Isola, Milan",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80"),
    price: 275,
    rating: 4.88,
    reviews: 156,
    date: "May 18 – 23"
  },
  {
    id: 710,
    title: "Loft Tortona",
    location: "Tortona, Milan",
    image: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&q=80"),
    price: 365,
    rating: 4.94,
    reviews: 212,
    isSuperhost: true,
    date: "May 10 – 15"
  },
  {
    id: 711,
    title: "Villa Città Studi",
    location: "Città Studi, Milan",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80"),
    price: 395,
    rating: 4.93,
    reviews: 198,
    date: "May 20 – 25"
  },
  {
    id: 712,
    title: "Apartment Ticinese",
    location: "Ticinese, Milan",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
    images: generateImages("https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80"),
    price: 315,
    rating: 4.90,
    reviews: 167,
    date: "May 8 – 13"
  }
];


// Collections array for routing
export const collections = [
  {
    id: "featured-hotels-paris",
    title: "Featured hotels in Paris",
    listings: featuredHotels
  },
  {
    id: "london-listings",
    title: "Available next month in London",
    listings: londonListings
  },
  {
    id: "rome-listings",
    title: "Stay in Rome",
    listings: romeListings
  },
  {
    id: "dubai-listings",
    title: "Available next month in Dubai",
    listings: dubaiListings
  },
  {
    id: "budapest-listings",
    title: "Stay in Budapest",
    listings: budapestListings
  },
  {
    id: "cape-town-listings",
    title: "Popular homes in Cape Town",
    listings: capeTownListings
  },
  {
    id: "milan-listings",
    title: "Check out homes in Milan",
    listings: milanListings
  }
];
