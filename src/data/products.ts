export type Product = {
  id: string;
  name: string;
  price: number;
  category: "Remote Key" | "Key Shell" | "Transponder Key" | "Key Blade" | "Smart Key";
  brand: string;
  model?: string;
  years?: string;
  description: string;
  image: string;
  images?: string[];
  inStock: boolean;
  // Optional detailed specs
  code?: string;
  frequency?: string;
  keyProfile?: string;
  transponder?: string;
  oemPartNumber?: string;
  fccId?: string;
  battery?: string;
  buttons?: string;
  // Simple list of button type options with their images
  buttonOptions?: {
    label: string;    // "2-button" or "3-button"
    image: string;
    price?: number;
  }[];
};

export const products: Product[] = [
  // Example entries – add your real products the same way
 
  { id: "1", name: "Toyota Yaris Remote Key", price: 29, category: "Remote Key", brand: "Toyota", model: "Yaris", years: "2005-2013", description: "Remote key for Toyota Yaris 2006-2013.", image: "/products/Yaris2b.jpeg", images: ["/products/Yaris3b.jpeg"], inStock: true, keyProfile: "toy47", frequency: "433Mhz", battery: "2032", transponder: "ID70", buttonOptions: [ { label: "2-button", image: "/products/Yaris2b.jpeg" }, { label: "3-button", image: "/products/Yaris3b.jpeg" } ] },
  { id: "2", name: "Toyota Yaris Remote Key", price: 29, category: "Remote Key", brand: "Toyota", model: "Yaris", years: "2013-2020", description: "Remote key for Toyota Yaris 2013-2020.", image: "/products/Yaris2b.jpeg", images: ["/products/Yaris3b.jpeg"], inStock: true, keyProfile: "toy51", frequency: "433Mhz", battery: "2032", transponder: "ID75 H (3A)", buttonOptions: [ { label: "2-button", image: "/products/Toy2B.jpg" }, { label: "3-button", image: "/products/Yaris3b.jpeg" } ] },
  { id: "3", name: "Toyota Yaris Smart Key", price: 58, category: "Smart Key", brand: "Toyota", model: "Yaris", years: "2013-2020", description: "Smart key for Toyota Yaris 2013-2020.", image: "/products/YarisS2b.jpeg", images: ["/products/YarisS3b.jpeg"], inStock: true, keyProfile: "toy48", frequency: "433Mhz", battery: "2032", transponder: "ID47 H (88)", buttonOptions: [ { label: "2-button", image: "/products/YarisS2b.jpeg" }, { label: "3-button", image: "/products/YarisS3b.jpeg" } ] },
  { id: "4", name: "Toyota Yaris Smart Key", price: 60, category: "Smart Key", brand: "Toyota", model: "Yaris", years: "2020-", description: "Smart key for Toyota Yaris 2020-.", image: "/products/YarisSS2b.jpeg", images: ["/products/YarisSS3b.jpeg"], inStock: true, keyProfile: "toy48", frequency: "433Mhz", battery: "2032", transponder: "4A", buttonOptions: [ { label: "2-button", image: "/products/YarisSS2b.jpeg" }, { label: "3-button", image: "/products/YarisSS3b.jpeg" } ] },
  { id: "5", name: "Toyota Auris Remote Key", price: 29, category: "Remote Key", brand: "Toyota", model: "Auris", years: "2006-2012", description: "Remote key for Toyota Yaris 2006-2012.", image: "/products/Yaris2b.jpeg", images: ["/products/Yaris3b.jpeg"], inStock: true, keyProfile: "toy47", frequency: "433Mhz", battery: "2032", transponder: "ID70", buttonOptions: [ { label: "2-button", image: "/products/Yaris2b.jpeg" }, { label: "3-button", image: "/products/Yaris3b.jpeg" } ] },
  { id: "6", name: "Toyota Auris Smart Key", price: 58, category: "Smart Key", brand: "Toyota", model: "Auris", years: "2006-2012", description: "Smart key for Toyota Auris 2006-2012.", image: "/products/YarisS2b.jpeg", images: ["/products/YarisS3b.jpeg"], inStock: true, keyProfile: "toy48", frequency: "433Mhz", battery: "2032", transponder: "ID47 H (88)", buttonOptions: [ { label: "2-button", image: "/products/YarisS2b.jpeg" }, { label: "3-button", image: "/products/YarisS3b.jpeg" } ] },
  { id: "6", name: "Toyota Auris Smart Key", price: 58, category: "Smart Key", brand: "Toyota", model: "Auris", years: "2012-2018", description: "Smart key for Toyota Auris 2012-2018.", image: "/products/YarisS2b.jpeg", images: ["/products/YarisS3b.jpeg"], inStock: true, keyProfile: "toy48", frequency: "433Mhz", battery: "2032", transponder: "ID47 H (88)", buttonOptions: [ { label: "2-button", image: "/products/YarisS2b.jpeg" }, { label: "3-button", image: "/products/YarisS3b.jpeg" } ] },

  // Add more products here following the same structure
];
