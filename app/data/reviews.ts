export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export const reviews: Review[] = [
  {
    id: "1",
    author: "Ahmed K.",
    rating: 5,
    text: "Best chai in Dubai! The doodh patti is exactly how my grandmother used to make it. Always fresh and hot.",
    date: "2024-01-15",
  },
  {
    id: "2",
    author: "Fatima S.",
    rating: 5,
    text: "Love their aloo paratha! Perfectly spiced and served piping hot. The staff is very friendly and service is quick.",
    date: "2024-01-10",
  },
  {
    id: "3",
    author: "Bilal M.",
    rating: 5,
    text: "Great spot for late night chai and paratha. Clean place, good prices, and consistent quality every time.",
    date: "2024-01-08",
  },
  {
    id: "4",
    author: "Ayesha R.",
    rating: 4,
    text: "The Kashmiri chai is amazing! Perfect with their biscuits. Family seating is comfortable too.",
    date: "2024-01-05",
  },
  {
    id: "5",
    author: "Usman A.",
    rating: 5,
    text: "Fast service and delicious food. The chicken paratha roll is my go-to for takeaway. Highly recommend!",
    date: "2024-01-02",
  },
  {
    id: "6",
    author: "Zainab H.",
    rating: 5,
    text: "Very hygienic kitchen and the taste is always the same. Their masala chai warms my soul on cold evenings.",
    date: "2023-12-28",
  },
];
