export interface ReviewItem {
  quote: string;
  author: string;
  date: string;
  rating: number;
  highlight: string;
}

export const GOOGLE_RATING_DATA = {
  score: "5.0",
  maxScore: "5.0",
  reviewCount: 12,
  summary: "5.0 rating across 12 verified reviews on Google Maps",
};

export const REVIEWS_DATA: ReviewItem[] = [
  {
    quote:
      "Went in around 11:30 PM without booking. Private room was clean, towels were fresh, and the therapist knew exactly where my lower back was stiff. Good professional service.",
    author: "Rahul K.",
    date: "October 2026",
    rating: 5,
    highlight: "Late night walk-in & room cleanliness",
  },
  {
    quote:
      "Clean setup on the 2nd floor above Darshan Plywood. The warm sesame oil massage relieved heavy neck stiffness after long driving on the expressway.",
    author: "Amit P.",
    date: "September 2026",
    rating: 5,
    highlight: "Warm herbal oil & pain relief",
  },
  {
    quote:
      "Proper traditional techniques without any unnecessary drama. Hot shower attached to the room was clean and ready immediately after.",
    author: "Priya S.",
    date: "November 2026",
    rating: 5,
    highlight: "Private attached washroom & hygiene",
  },
  {
    quote:
      "I work night shifts near Hinjewadi and arrived at 2:30 AM. Front desk answered the phone right away and had a room prepared within 10 minutes. Will visit again.",
    author: "Vikram M.",
    date: "August 2026",
    rating: 5,
    highlight: "24-hour availability & quick response",
  },
];
