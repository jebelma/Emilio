export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  category: "Economy" | "Family" | "Large" | "Medium";
  passengers: number;
  transmission: string;
  fuel: string;
  dailyPrice: number;
  weeklyPrice: number;
  includedMileage: string;
  deposit: number;
  available: boolean;
  image: string;
  images?: string[];
  description: string;
};

export const vehicles: Vehicle[] = [
  {
    id: "Chrysler Grand Voyager-2009",
    make: "Chrysler",
    model: "Grand Voyager",
    year: 2009,
    category: "Family",
    passengers: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    dailyPrice: 60,
    weeklyPrice: 380,
    includedMileage: "—",
    deposit: 300,
    available: true,
    image: "/products/Voyager.jpeg",
    description: "Spacious 7-seat family van offering excellent passenger comfort and generous luggage space. Ideal for large families, group travel, holidays and longer journeys..",
  },
  {
    id: "BMW-2012",
    make: "BMW",
    model: "F11",
    year: 2012,
    category: "Medium",
    passengers: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    dailyPrice: 60,
    weeklyPrice: 380,
    includedMileage: "—",
    deposit: 300,
    available: true,
    image: "/products/F11.jpeg",
    description: "Premium estate car offering excellent driving comfort, a spacious interior and generous luggage capacity. Ideal for family trips, business travel and longer journeys..",
  },
  {
    id: "Peugeot-2012",
    make: "Peugeot",
    model: "508",
    year: 2012,
    category: "Medium",
    passengers: 5,
    transmission: "Manual",
    fuel: "Diesel",
    dailyPrice: 45,
    weeklyPrice: 280,
    includedMileage: "—",
    deposit: 200,
    available: true,
    image: "/products/508.jpeg",
    description: "Large passenger vehicle. Comfortable for groups and extra luggage.",
  },
  {
    id: "Volkswagen-2012",
    make: "Golf",
    model: "Golf VI",
    year: 2012,
    category: "Economy",
    passengers: 5,
    transmission: "Manual",
    fuel: "Diesel",
    dailyPrice: 45,
    weeklyPrice: 260,
    includedMileage: "—",
    deposit: 200,
    available: true,
    image: "/products/Golf.jpeg",
    description: "Practical and economical estate car offering comfortable driving, a spacious interior and good luggage capacity. Ideal for everyday use, small families and longer journeys..",
  },
  {
    id: "Skoda-2012",
    make: "Superp",
    model: "Superb",
    year: 2012,
    category: "Economy",
    passengers: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    dailyPrice: 47,
    weeklyPrice: 270,
    includedMileage: "—",
    deposit: 200,
    available: true,
    image: "/products/Superb.jpeg",
    description: "Practical and economical estate car offering comfortable driving, a spacious interior and good luggage capacity. Ideal for everyday use, small families and longer journeys..",
  },
  ];


