export const serviceCategories = [
  {
    category: "Chefs",
    items: [
      { id: "c1", title: "Authentic Roman meal", host: "Hosted by Chef Marco", price: 81, priceUnit: "guest", rating: 4.97, reviews: 143, isSuperhost: false, image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=80" },
      { id: "c2", title: "Hyperlocal, foraged fare by Clair", host: "Hosted by Clair", price: 99, priceUnit: "guest", minBooking: 190, rating: 5.0, reviews: 67, isSuperhost: false, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" },
      { id: "c3", title: "Behind the flame and fusion flavors by Erick", host: "Hosted by Erick", price: 68, priceUnit: "guest", minBooking: 117, rating: 5.0, reviews: 89, isSuperhost: true, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80" },
      { id: "c4", title: "Vibrant Cali-Mediterranean menus by Liza", host: "Hosted by Liza", price: 65, priceUnit: "group", rating: 5.0, reviews: 54, isSuperhost: false, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80" },
      { id: "c5", title: "Luxury Private Dining by Chef Jimmy Matiz", host: "Hosted by Jimmy", price: 165, priceUnit: "guest", minBooking: 1300, rating: 5.0, reviews: 38, isSuperhost: false, image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80" },
      { id: "c6", title: "Catalan cuisine by Cristina", host: "Hosted by Cristina", price: 46, priceUnit: "guest", rating: null, reviews: 0, isSuperhost: false, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80" },
      { id: "c7", title: "International gourmet fusion by Brian", host: "Hosted by Brian", price: 90, priceUnit: "guest", rating: null, reviews: 0, isSuperhost: false, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80" },
      { id: "c8", title: "Stunning charcuterie boards by Ilonka", host: "Hosted by Ilonka", price: 99, priceUnit: "guest", rating: null, reviews: 0, isSuperhost: false, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80" },
    ],
  },
  {
    category: "Training",
    items: [
      { id: "t1", title: "Yoga and embodiment by Julia", host: "Hosted by Julia", price: 25, priceUnit: "guest", minBooking: 200, rating: 5.0, reviews: 112, isSuperhost: false, image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80" },
      { id: "t2", title: "High-energy workouts by Vicky", host: "Redondo Beach, United States", price: 160, priceUnit: "guest", rating: 5.0, reviews: 45, isSuperhost: false, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80" },
      { id: "t3", title: "Total body training by Peter", host: "Pasadena, United States", price: 95, priceUnit: "guest", rating: 5.0, reviews: 78, isSuperhost: false, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80" },
      { id: "t4", title: "Restorative fitness by Taylor", host: "Los Angeles, United States", price: 68, priceUnit: "guest", rating: 5.0, reviews: 93, isSuperhost: false, image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80" },
      { id: "t5", title: "Barre and Wellness Pop-up by Kimberly Taylor", host: "Miami, United States", price: 50, priceUnit: "guest", rating: 5.0, reviews: 61, isSuperhost: false, image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80" },
      { id: "t6", title: "Sun-sweat by Nishant", host: "San Diego, United States", price: 100, priceUnit: "guest", rating: null, reviews: 0, isSuperhost: false, image: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80" },
      { id: "t7", title: "Ritual yoga by Ana Ponzo - Metropolitan Park", host: "Zapopan, Mexico", price: 23, priceUnit: "guest", minBooking: 45, rating: null, reviews: 0, isSuperhost: false, image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80" },
    ],
  },
  {
    category: "Massage",
    items: [
      { id: "ms1", title: "Good Massage Mobile Services", host: "Hosted by Team", price: 150, priceUnit: "guest", rating: 5.0, reviews: 234, isSuperhost: true, image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80" },
      { id: "ms2", title: "Hollywood recovery and relaxation by Deisy & team", host: "Los Angeles, United States", price: 60, priceUnit: "guest", rating: 4.76, reviews: 187, isSuperhost: false, image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&q=80" },
      { id: "ms3", title: "Deep tissue massage by Olga - London", host: "London", price: 100, priceUnit: "guest", rating: 5.0, reviews: 143, isSuperhost: false, image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80" },
      { id: "ms4", title: "Relaxing touch by Michael", host: "Hosted by Michael", price: 130, priceUnit: "guest", rating: null, reviews: 0, isSuperhost: false, image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80" },
      { id: "ms5", title: "The Massage Escape Guy: In-home Massage", host: "Hosted by Team", price: 80, priceUnit: "guest", rating: 5.0, reviews: 312, isSuperhost: true, image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80" },
      { id: "ms6", title: "Relaxing massages by Raúl", host: "Mexico City, Mexico", price: 75, priceUnit: "guest", rating: null, reviews: 0, isSuperhost: false, image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&q=80" },
      { id: "ms7", title: "Aromatherapeutic massage by Jenna", host: "Hosted by Jenna", price: 95, priceUnit: "guest", rating: null, reviews: 0, isSuperhost: false, image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80" },
    ],
  },
];

// legacy export for any existing imports
export const services = serviceCategories.flatMap((c) => c.items.map((s) => ({ ...s, category: c.category })));
