export const phoneNumber = "0794156600";
export const whatsappNumber = "254794156600";

export function whatsappHref(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const heroImage =
  "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=2400&q=85";

export const serviceCards = [
  {
    id: "corporate",
    title: "Corporate Meetings",
    label: "Business Essential",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBSqgeYDWsGVbFuRSf2qH8biMXlm-O_-204Wpq5ae0ecbfDJmPbKQem5JdivTN5IttGnkZ6fREyM7JAK2h8dHcJhNJl1fXNPiwFtjFRHk79wQyPe7SVUy11Q-sSNg-4YF7AD3v2ZOR88wWhta6xRmgohmkQinJRw8duU_upOL3jUYBpIDZC0qTevhX_S37waLEAPe5yP2tY7zsB1pVooKB27sBSbTxWN10VThIjhTNfUIxpne1xnqdMx4O_6t47cJBm0xt4pu1mkDdf",
    description:
      "Boardroom breakfasts, executive lunches, and high-stakes meeting catering delivered on time with polished service.",
    points: ["On-time setup", "Dietary labeling", "Dedicated planner"],
  },
  {
    id: "social-events",
    title: "Social Events",
    label: "Weddings & Ruracios",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDCrKjyitwBKTaFjPE_bNQSRlZnvObWlzBuFmfrEeO_adQYBFGLvhY-iXftvfVUNetB9DPbU7Qw63OCc31RoeOV1Gcf7PM64parLH-YEJXxMwMPLNxc8fvpMZzFahqf9Kzugcd5Wx7Gq9yngvBDJfQPZKG_FCI4PyP4k65sfmg1Dqqh0IpZHN5o747LaxIcK1aJ_fUD_T16pNNiQ6vDTu96WDflZAav0O1E2xyh6PNjeFXB7_66mGophqxCO9hM0jzBOhHzUE3LUgsl",
    description:
      "Traditional Ruracios, modern weddings, galas, and private celebrations with menus that honor heritage and taste.",
    points: ["Nyama choma stations", "Pilau and kachumbari", "Guest service teams"],
  },
  {
    id: "staff-dining",
    title: "Staff Breakfast/Lunch",
    label: "Daily Fuel",
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLuJydLsTQm5ifMVgTVcAGAkg3inQ4aW2TiWyfubvfCLYxZE2602eQAMuifNftJpgamotoxV06nZlBVW7e10kHEA4DkinhVtHRXocHh_ImZ4qgFGI8LbLOq29RQJGqT149tdrSGyLYsrZJv7oc16ANqNkHRsU6VNDb9sPJGLqUXF0Af0whkV4U53K0LV8D6YGPjXMPREvGe8V7z9dSqtKi6JFT2wq2MHGsXAqkb008YLo4mRF3o2iv8ekr8",
    description:
      "Recurring staff dining for Nairobi offices, from morning coffee spreads to healthy hot lunches.",
    points: ["Breakfast club", "Full board plans", "Executive lunch boxes"],
  },
];

export const menuDays = [
  {
    day: "Monday",
    feature: "Oven Roast Goat Meat with Mint Sauce",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85",
    groups: [
      { title: "Salads & Starters", items: ["Assorted garden salad with house dressing"] },
      {
        title: "Main Course",
        items: ["Oven roast goat meat", "Pan fried fish fillet with tartar sauce"],
      },
      {
        title: "Accompaniments",
        items: ["Potato wedges", "Steamed vegetable rice", "Creamed spinach"],
      },
      { title: "Dessert", items: ["Fruit salad"] },
    ],
  },
  {
    day: "Tuesday",
    feature: "Fried Chicken Breasts and Beef Stew",
    image:
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=1200&q=85",
    groups: [
      { title: "Mains", items: ["Herb fried chicken breasts", "Beef stew with spring vegetables"] },
      { title: "Sides", items: ["Brown and white chapatti", "Saffron rice", "Seasonal vegetables"] },
      { title: "Dessert", items: ["Slices of watermelon"] },
    ],
  },
  {
    day: "Wednesday",
    feature: "Grilled Pork Chops Glazed with Honey",
    image:
      "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=1200&q=85",
    groups: [
      { title: "Salad & Main", items: ["Tossed green salad", "Mini beef pepper steak"] },
      {
        title: "Sides & Sweets",
        items: ["Kikuyu irio", "Spaghetti in tomato concasse", "Vanilla cake with custard"],
      },
    ],
  },
];

export const galleryItems = [
  {
    title: "Corporate Luncheon",
    category: "Corporate",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBSqgeYDWsGVbFuRSf2qH8biMXlm-O_-204Wpq5ae0ecbfDJmPbKQem5JdivTN5IttGnkZ6fREyM7JAK2h8dHcJhNJl1fXNPiwFtjFRHk79wQyPe7SVUy11Q-sSNg-4YF7AD3v2ZOR88wWhta6xRmgohmkQinJRw8duU_upOL3jUYBpIDZC0qTevhX_S37waLEAPe5yP2tY7zsB1pVooKB27sBSbTxWN10VThIjhTNfUIxpne1xnqdMx4O_6t47cJBm0xt4pu1mkDdf",
    height: "h-[520px]",
  },
  {
    title: "Prime Roast Nyama Choma",
    category: "Signature",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDCrKjyitwBKTaFjPE_bNQSRlZnvObWlzBuFmfrEeO_adQYBFGLvhY-iXftvfVUNetB9DPbU7Qw63OCc31RoeOV1Gcf7PM64parLH-YEJXxMwMPLNxc8fvpMZzFahqf9Kzugcd5Wx7Gq9yngvBDJfQPZKG_FCI4PyP4k65sfmg1Dqqh0IpZHN5o747LaxIcK1aJ_fUD_T16pNNiQ6vDTu96WDflZAav0O1E2xyh6PNjeFXB7_66mGophqxCO9hM0jzBOhHzUE3LUgsl",
    height: "h-96",
  },
  {
    title: "Swahili Pilau Perfection",
    category: "Kenyan Meals",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCMIIpbEBe1StRimmGTv_Z9wVUTtXBnXsvccsNb5WFp22fbDoOY4TgtkrkhK4Hr2lbM-njrqBZb-nHdb6micCKLiwhItblCWoPhWtsBNI6zs8tujO5UDmhvQtZDQWty6qUS6nuEYD8NcYZutWjVwwrlvoewyow75hM4eUw2melzl81eF9Suzp4gpkcmX67jhPVkxicBkdaNJZOW1H5HfFv_PrrahS1HDY51F5HRUkYy6awCnlA2tInc7OTl6oarNHGFWEHzU_V5e589",
    height: "h-80",
  },
  {
    title: "Ruracio Celebration Table",
    category: "Social",
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLtL82Reaqs6COCuV1lYCvojxfrsrLWkW--hH43PGyrzpVeUGP_qoNTjINHlQ0bqzApudT37-r-gmTl-seT-amMi6uYPviBWByAg6hsAPYPTvuGKQOgpuTm_p6-aBUAJq3WPDLo5noeTwTzk6J9oYUghuZG0UxQkeQeR2ZxnXxEqpDQs4hI0A316RYdNT1ZED7OWcGOfiH2keeiFafBH80hASeRamxKWv1CpEZ8KFqpip56ZCXv0YcrT9C8",
    height: "h-[460px]",
  },
  {
    title: "Nairobi Office Dining",
    category: "Office",
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLuJydLsTQm5ifMVgTVcAGAkg3inQ4aW2TiWyfubvfCLYxZE2602eQAMuifNftJpgamotoxV06nZlBVW7e10kHEA4DkinhVtHRXocHh_ImZ4qgFGI8LbLOq29RQJGqT149tdrSGyLYsrZJv7oc16ANqNkHRsU6VNDb9sPJGLqUXF0Af0whkV4U53K0LV8D6YGPjXMPREvGe8V7z9dSqtKi6JFT2wq2MHGsXAqkb008YLo4mRF3o2iv8ekr8",
    height: "h-96",
  },
];
