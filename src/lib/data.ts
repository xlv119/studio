export type MenuItem = {
  category: string;
  items: {
    name: string;
    description: string;
    price: string;
  }[];
};

export const menu: MenuItem[] = [
  {
    category: "Espresso Drinks",
    items: [
      { name: "Espresso", description: "A concentrated coffee beverage brewed by forcing a small amount of nearly boiling water under pressure through finely-ground coffee beans.", price: "3.00" },
      { name: "Latte", description: "A coffee drink made with espresso and steamed milk.", price: "4.50" },
      { name: "Cappuccino", description: "An espresso-based coffee drink that originated in Italy, and is traditionally prepared with steamed milk foam.", price: "4.00" },
      { name: "Americano", description: "A type of coffee drink prepared by diluting an espresso with hot water, giving it a similar strength to, but different flavor from, traditionally brewed coffee.", price: "3.50" },
    ],
  },
  {
    category: "Brewed Coffee",
    items: [
      { name: "Drip Coffee", description: "A classic brewed coffee made with our house blend.", price: "2.50" },
      { name: "Pour Over", description: "A meticulously hand-brewed coffee that highlights the bean's unique flavors.", price: "5.00" },
      { name: "Cold Brew", description: "A smooth, low-acid coffee concentrate steeped in cold water for 12 hours.", price: "4.75" },
    ],
  },
  {
    category: "Pastries",
    items: [
      { name: "Croissant", description: "A buttery, flaky, viennoiserie pastry.", price: "3.25" },
      { name: "Almond Croissant", description: "A croissant filled with a sweet almond filling and topped with toasted almonds.", price: "4.00" },
      { name: "Pain au Chocolat", description: "A cuboid-shaped piece of yeast-leavened laminated dough, similar in texture to a puff pastry, with one or two pieces of dark chocolate in the centre.", price: "3.75" },
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "The best coffee I've ever had! The ambiance is so cozy and inviting. It's my go-to spot for my morning cup.",
    name: "Aisha Al-Farsi",
    role: "Local Artist",
  },
  {
    quote: "Khalifa Cafe is a gem. The staff is incredibly friendly, and their pour-over is a work of art. A must-visit for any coffee enthusiast.",
    name: "Ben Carter",
    role: "Photographer",
  },
  {
    quote: "I love the pastries here, especially the almond croissant. They are always fresh and delicious. Perfect pairing with their latte.",
    name: "Fatima El-Amin",
    role: "Food Blogger",
  },
  {
    quote: "A perfect place to work and sip on some high-quality coffee. The Wi-Fi is fast and the atmosphere is productive yet relaxing.",
    name: "Omar Hassan",
    role: "Freelance Writer",
  },
];

export type GalleryImage = {
  id: string;
  alt: string;
};

export const galleryImages: GalleryImage[] = [
  { id: "gallery1", alt: "A cup of latte with intricate art on a wooden table." },
  { id: "gallery2", alt: "The cozy interior of Khalifa Cafe with warm lighting and comfortable seating." },
  { id: "gallery3", alt: "A close-up of a freshly baked croissant on a plate." },
  { id: "gallery4", alt: "A barista carefully preparing a pour-over coffee." },
  { id: "gallery5", alt: "The exterior of Khalifa Cafe with a welcoming sign." },
  { id: "gallery6", alt: "A selection of colorful pastries displayed at the counter." },
];
