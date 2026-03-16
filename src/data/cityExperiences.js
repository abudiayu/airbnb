const img = (q) => `https://images.unsplash.com/photo-${q}?w=600&q=80`;

export const cityExperiences = [
  {
    city: "Paris",
    items: [
      { id: "p1", title: "Learn to bake classic French croissants", price: 121, rating: 4.95, reviews: 312, isSuperhost: true, image: img("1556909114-f6e7ad7d3136"), location: "Paris" },
      { id: "p2", title: "Speakeasy secrets: discover Paris's hidden bars", price: 29, rating: 4.9, reviews: 198, isSuperhost: true, image: img("1510812431401-41d2bd2722f3"), location: "Paris" },
      { id: "p3", title: "No Diet Club - Best food tour in Le Marais", price: 75, rating: 4.93, reviews: 276, isSuperhost: true, image: img("1414235077428-338989a2e8c0"), location: "Paris" },
      { id: "p4", title: "Haunted Paris Tour - Ghosts, Legends, True Crime", price: 29, rating: 4.97, reviews: 421, isSuperhost: true, image: img("1499856871958-5b9627545d1a"), location: "Paris" },
      { id: "p5", title: "Learn to bake French macarons in a private kitchen", price: 109, rating: 4.95, reviews: 187, isSuperhost: true, image: img("1558618666-fcd25c85cd64"), location: "Paris" },
      { id: "p6", title: "French wine, champagne and cheese in a hidden shop", price: 91, rating: 4.99, reviews: 143, isSuperhost: true, image: img("1510812431401-41d2bd2722f3"), location: "Paris" },
      { id: "p7", title: "Discover your colorimetry", price: 107, rating: 4.95, reviews: 89, isSuperhost: false, image: img("1490481651871-ab68de25d43d"), location: "Paris" },
      { id: "p8", title: "Discover Paris in a stylish Citroën", price: 109, rating: 4.97, reviews: 234, isSuperhost: true, image: img("1499856871958-5b9627545d1a"), location: "Paris" },
    ],
  },
  {
    city: "London",
    items: [
      { id: "l1", title: "Explore 30+ London sights", price: 24, rating: 4.91, reviews: 567, isSuperhost: true, image: img("1513635269975-59663e0ac1ad"), location: "London" },
      { id: "l2", title: "Top-Rated London Harry Potter Tour—Family Friendly", price: 18, rating: 4.86, reviews: 892, isSuperhost: true, image: img("1533929736458-ca588d08c8be"), location: "London" },
      { id: "l3", title: "Walk London with a local in easy English", price: 20, rating: 4.98, reviews: 341, isSuperhost: true, image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600&q=80", location: "London" },
      { id: "l4", title: "Explore the hidden pubs of London", price: 39, rating: 4.96, reviews: 278, isSuperhost: true, image: img("1510812431401-41d2bd2722f3"), location: "London" },
      { id: "l5", title: "Non-touristy & Unseen London with an Urban Planner", price: 56, rating: 4.97, reviews: 156, isSuperhost: true, image: img("1513635269975-59663e0ac1ad"), location: "London" },
      { id: "l6", title: "Changing of the Guard Walking Tour", price: 19, rating: 4.95, reviews: 445, isSuperhost: true, image: img("1533929736458-ca588d08c8be"), location: "London" },
      { id: "l7", title: "London sightseeing walking tour with 30 sights", price: 22, rating: 4.95, reviews: 389, isSuperhost: true, image: img("1486299267101-13aaf1a5d98a"), location: "London" },
      { id: "l8", title: "No Diet Club - Best food tour in East London", price: 83, rating: 4.96, reviews: 201, isSuperhost: true, image: img("1414235077428-338989a2e8c0"), location: "London" },
    ],
  },
  {
    city: "Rome",
    items: [
      { id: "r1", title: "Colosseum, Forum, and Palatine Hill Guided Tour", price: 62, rating: 4.68, reviews: 1203, isSuperhost: true, image: img("1552832230-c0197dd311b5"), location: "Rome" },
      { id: "r2", title: "Vatican & St Peter's Basilica: unlock the wonders", price: 69, rating: 4.97, reviews: 876, isSuperhost: true, image: img("1531572753322-ad063cecc140"), location: "Rome" },
      { id: "r3", title: "Make handmade fettuccine and tiramisu with a local", price: 57, rating: 4.87, reviews: 432, isSuperhost: true, image: img("1556910103-1c02745aae4d"), location: "Rome" },
      { id: "r4", title: "Step onto the arena floor at the Colosseum", price: 102, rating: 4.99, reviews: 654, isSuperhost: true, image: img("1552832230-c0197dd311b5"), location: "Rome" },
      { id: "r5", title: "Complete Vatican Tour: Museums, Sistine & Basilica", price: 98, rating: 4.89, reviews: 543, isSuperhost: true, image: img("1531572753322-ad063cecc140"), location: "Rome" },
      { id: "r6", title: "Discover Rome Highlights by Golf Cart", price: 52, rating: 4.97, reviews: 321, isSuperhost: true, image: img("1499856871958-5b9627545d1a"), location: "Rome" },
      { id: "r7", title: "Make pasta and tiramisù with wine and limoncello", price: 65, rating: 4.88, reviews: 287, isSuperhost: true, image: img("1556910103-1c02745aae4d"), location: "Rome" },
      { id: "r8", title: "Focaccia, Pesto e Tiramisù in the Roman countryside", price: 92, rating: 5.0, reviews: 178, isSuperhost: true, image: img("1414235077428-338989a2e8c0"), location: "Rome" },
    ],
  },
  {
    city: "Madrid",
    items: [
      { id: "m1", title: "Freetour Discover the historic Madrid", price: 3, rating: 4.85, reviews: 2341, isSuperhost: true, image: img("1539037116277-4db20889f2d4"), location: "Madrid" },
      { id: "m2", title: "Enjoy Authentic Flamenco", price: 36, rating: 4.89, reviews: 876, isSuperhost: true, image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=600&q=80", location: "Madrid" },
      { id: "m3", title: "Discover Prado's masterpieces", price: 43, rating: 4.99, reviews: 432, isSuperhost: true, image: img("1531572753322-ad063cecc140"), location: "Madrid" },
      { id: "m4", title: "Explore Madrid's best rooftop bars with a US expat", price: 27, rating: 4.94, reviews: 321, isSuperhost: true, image: img("1510812431401-41d2bd2722f3"), location: "Madrid" },
      { id: "m5", title: "Taste Spanish wines in Madrid", price: 23, rating: 4.93, reviews: 287, isSuperhost: true, image: img("1510812431401-41d2bd2722f3"), location: "Madrid" },
      { id: "m6", title: "Tim Bikes highlights bike tour Madrid", price: 34, rating: 4.92, reviews: 198, isSuperhost: true, image: img("1499856871958-5b9627545d1a"), location: "Madrid" },
      { id: "m7", title: "Hidden Madrid: History, Secrets and Stories", price: 33, rating: 4.91, reviews: 156, isSuperhost: true, image: img("1539037116277-4db20889f2d4"), location: "Madrid" },
      { id: "m8", title: "Travel through medieval Spain in Toledo and Segovia", price: 149, rating: 4.93, reviews: 234, isSuperhost: true, image: img("1499856871958-5b9627545d1a"), location: "Madrid" },
    ],
  },
  {
    city: "Barcelona",
    items: [
      { id: "b1", title: "Watch Barça match with local top fan seats", price: 457, rating: 4.96, reviews: 543, isSuperhost: true, image: img("1539037116277-4db20889f2d4"), location: "Barcelona" },
      { id: "b2", title: "Sunset Sail in Barcelona w/ young & local captain", price: 57, rating: 4.91, reviews: 432, isSuperhost: true, image: img("1544551763-46a013bb70d5"), location: "Barcelona" },
      { id: "b3", title: "Sagrada Familia Sunset and Gaudi Tour", price: 4, rating: 4.92, reviews: 876, isSuperhost: true, image: img("1531572753322-ad063cecc140"), location: "Barcelona" },
      { id: "b4", title: "Paella in my secret garden", price: 79, rating: 4.98, reviews: 321, isSuperhost: true, image: img("1414235077428-338989a2e8c0"), location: "Barcelona" },
      { id: "b5", title: "Step inside the Sagrada Familia with a guide", price: 68, rating: 4.79, reviews: 654, isSuperhost: true, image: img("1531572753322-ad063cecc140"), location: "Barcelona" },
      { id: "b6", title: "THiS Is PaellA make paella with an expert chef", price: 69, rating: 4.99, reviews: 287, isSuperhost: true, image: img("1414235077428-338989a2e8c0"), location: "Barcelona" },
      { id: "b7", title: "Midday and sunset sailing", price: 52, rating: 4.9, reviews: 198, isSuperhost: false, image: img("1544551763-46a013bb70d5"), location: "Barcelona" },
      { id: "b8", title: "Champagne on a sunset sailboat ride", price: 45, rating: 4.92, reviews: 312, isSuperhost: true, image: img("1544551763-46a013bb70d5"), location: "Barcelona" },
    ],
  },
];
