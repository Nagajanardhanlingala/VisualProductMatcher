import { supabase } from './supabase';

export const sampleProducts = [
  {
    name: "Modern Black Office Chair",
    category: "Furniture",
    description: "Ergonomic office chair with adjustable height and lumbar support",
    image_url: "https://images.pexels.com/photos/6942066/pexels-photo-6942066.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 299.99,
    tags: ["chair", "office", "furniture", "black", "ergonomic"]
  },
  {
    name: "Minimalist White Desk",
    category: "Furniture",
    description: "Clean and simple workspace solution",
    image_url: "https://images.pexels.com/photos/7534555/pexels-photo-7534555.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 449.99,
    tags: ["desk", "furniture", "white", "minimalist"]
  },
  {
    name: "Leather Backpack",
    category: "Accessories",
    description: "Premium leather backpack for daily commute",
    image_url: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 129.99,
    tags: ["backpack", "leather", "accessories", "brown"]
  },
  {
    name: "Wireless Headphones",
    category: "Electronics",
    description: "Noise-cancelling wireless headphones with 30-hour battery",
    image_url: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 249.99,
    tags: ["headphones", "electronics", "wireless", "audio"]
  },
  {
    name: "Ceramic Coffee Mug",
    category: "Kitchenware",
    description: "Handcrafted ceramic mug with unique glaze",
    image_url: "https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 24.99,
    tags: ["mug", "coffee", "ceramic", "kitchenware"]
  },
  {
    name: "Vintage Camera",
    category: "Electronics",
    description: "Classic film camera in excellent condition",
    image_url: "https://images.pexels.com/photos/6931071/pexels-photo-6931071.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 399.99,
    tags: ["camera", "vintage", "photography", "electronics"]
  },
  {
    name: "Indoor Plant - Monstera",
    category: "Home Decor",
    description: "Large monstera deliciosa in ceramic pot",
    image_url: "https://images.pexels.com/photos/6208086/pexels-photo-6208086.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 49.99,
    tags: ["plant", "monstera", "decor", "indoor"]
  },
  {
    name: "Running Sneakers",
    category: "Footwear",
    description: "Lightweight running shoes with excellent cushioning",
    image_url: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 119.99,
    tags: ["shoes", "sneakers", "running", "sports"]
  },
  {
    name: "Glass Water Bottle",
    category: "Accessories",
    description: "Eco-friendly borosilicate glass bottle",
    image_url: "https://images.pexels.com/photos/4021868/pexels-photo-4021868.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 29.99,
    tags: ["bottle", "water", "glass", "eco-friendly"]
  },
  {
    name: "Yoga Mat",
    category: "Sports",
    description: "Non-slip yoga mat with carrying strap",
    image_url: "https://images.pexels.com/photos/4325476/pexels-photo-4325476.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 39.99,
    tags: ["yoga", "mat", "exercise", "fitness"]
  },
  {
    name: "Stainless Steel Watch",
    category: "Accessories",
    description: "Classic timepiece with automatic movement",
    image_url: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 599.99,
    tags: ["watch", "accessories", "steel", "luxury"]
  },
  {
    name: "Wooden Cutting Board",
    category: "Kitchenware",
    description: "Handmade acacia wood cutting board",
    image_url: "https://images.pexels.com/photos/6544373/pexels-photo-6544373.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 44.99,
    tags: ["cutting board", "wood", "kitchen", "cooking"]
  },
  {
    name: "Table Lamp",
    category: "Lighting",
    description: "Modern LED desk lamp with adjustable brightness",
    image_url: "https://images.pexels.com/photos/3935350/pexels-photo-3935350.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 79.99,
    tags: ["lamp", "lighting", "desk", "LED"]
  },
  {
    name: "Canvas Tote Bag",
    category: "Accessories",
    description: "Durable cotton canvas shopping bag",
    image_url: "https://images.pexels.com/photos/5706208/pexels-photo-5706208.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 19.99,
    tags: ["bag", "tote", "canvas", "shopping"]
  },
  {
    name: "Bluetooth Speaker",
    category: "Electronics",
    description: "Portable waterproof speaker with 360° sound",
    image_url: "https://images.pexels.com/photos/4790258/pexels-photo-4790258.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 89.99,
    tags: ["speaker", "bluetooth", "audio", "portable"]
  },
  {
    name: "Sunglasses",
    category: "Accessories",
    description: "UV protection polarized sunglasses",
    image_url: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 149.99,
    tags: ["sunglasses", "eyewear", "accessories", "UV"]
  },
  {
    name: "Notebook Set",
    category: "Stationery",
    description: "Set of 3 premium lined notebooks",
    image_url: "https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 24.99,
    tags: ["notebook", "stationery", "writing", "paper"]
  },
  {
    name: "Wall Clock",
    category: "Home Decor",
    description: "Minimalist wooden wall clock",
    image_url: "https://images.pexels.com/photos/1172588/pexels-photo-1172588.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 54.99,
    tags: ["clock", "wall", "decor", "wood"]
  },
  {
    name: "Dumbbell Set",
    category: "Sports",
    description: "Adjustable dumbbells 5-25 lbs",
    image_url: "https://images.pexels.com/photos/3112004/pexels-photo-3112004.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 199.99,
    tags: ["dumbbells", "fitness", "weights", "exercise"]
  },
  {
    name: "French Press Coffee Maker",
    category: "Kitchenware",
    description: "Stainless steel french press 1L capacity",
    image_url: "https://images.pexels.com/photos/3879495/pexels-photo-3879495.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 39.99,
    tags: ["coffee", "french press", "kitchen", "brewing"]
  },
  {
    name: "Throw Pillow",
    category: "Home Decor",
    description: "Soft velvet throw pillow with gold trim",
    image_url: "https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 34.99,
    tags: ["pillow", "decor", "velvet", "cushion"]
  },
  {
    name: "Smartphone Case",
    category: "Electronics",
    description: "Protective silicone phone case",
    image_url: "https://images.pexels.com/photos/6686456/pexels-photo-6686456.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 19.99,
    tags: ["phone case", "accessories", "protection", "silicone"]
  },
  {
    name: "Bookshelf",
    category: "Furniture",
    description: "5-tier industrial style bookshelf",
    image_url: "https://images.pexels.com/photos/4226805/pexels-photo-4226805.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 179.99,
    tags: ["bookshelf", "furniture", "storage", "industrial"]
  },
  {
    name: "Ceramic Vase",
    category: "Home Decor",
    description: "Handmade ceramic flower vase",
    image_url: "https://images.pexels.com/photos/5128095/pexels-photo-5128095.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 44.99,
    tags: ["vase", "ceramic", "decor", "flowers"]
  },
  {
    name: "Laptop Sleeve",
    category: "Accessories",
    description: "Padded laptop sleeve 15 inch",
    image_url: "https://images.pexels.com/photos/5846169/pexels-photo-5846169.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 29.99,
    tags: ["laptop", "sleeve", "protection", "accessories"]
  },
  {
    name: "Standing Mirror",
    category: "Home Decor",
    description: "Full-length standing mirror with wooden frame",
    image_url: "https://images.pexels.com/photos/6969791/pexels-photo-6969791.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 149.99,
    tags: ["mirror", "decor", "furniture", "wood"]
  },
  {
    name: "Dinner Plate Set",
    category: "Kitchenware",
    description: "Set of 6 porcelain dinner plates",
    image_url: "https://images.pexels.com/photos/5864245/pexels-photo-5864245.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 69.99,
    tags: ["plates", "dishes", "porcelain", "dining"]
  },
  {
    name: "Area Rug",
    category: "Home Decor",
    description: "Geometric pattern area rug 5x7 ft",
    image_url: "https://images.pexels.com/photos/5538089/pexels-photo-5538089.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 159.99,
    tags: ["rug", "carpet", "decor", "geometric"]
  },
  {
    name: "Pendant Necklace",
    category: "Jewelry",
    description: "Sterling silver pendant with natural stone",
    image_url: "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 89.99,
    tags: ["necklace", "jewelry", "silver", "pendant"]
  },
  {
    name: "Gaming Mouse",
    category: "Electronics",
    description: "RGB gaming mouse with programmable buttons",
    image_url: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 59.99,
    tags: ["mouse", "gaming", "computer", "RGB"]
  },
  {
    name: "Candle Set",
    category: "Home Decor",
    description: "Set of 3 scented soy candles",
    image_url: "https://images.pexels.com/photos/4207707/pexels-photo-4207707.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 39.99,
    tags: ["candles", "scented", "decor", "soy"]
  },
  {
    name: "Water Resistant Jacket",
    category: "Clothing",
    description: "Lightweight windbreaker jacket",
    image_url: "https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 89.99,
    tags: ["jacket", "clothing", "windbreaker", "waterproof"]
  },
  {
    name: "Kitchen Knife Set",
    category: "Kitchenware",
    description: "Professional chef knife set with block",
    image_url: "https://images.pexels.com/photos/2291597/pexels-photo-2291597.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 149.99,
    tags: ["knives", "kitchen", "chef", "cooking"]
  },
  {
    name: "Floor Cushion",
    category: "Home Decor",
    description: "Large meditation floor cushion",
    image_url: "https://images.pexels.com/photos/6207797/pexels-photo-6207797.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 49.99,
    tags: ["cushion", "floor", "meditation", "seating"]
  },
  {
    name: "Wireless Keyboard",
    category: "Electronics",
    description: "Mechanical wireless keyboard with backlight",
    image_url: "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 119.99,
    tags: ["keyboard", "wireless", "mechanical", "computer"]
  },
  {
    name: "Picnic Basket",
    category: "Accessories",
    description: "Wicker picnic basket with service for 4",
    image_url: "https://images.pexels.com/photos/5490965/pexels-photo-5490965.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 79.99,
    tags: ["basket", "picnic", "wicker", "outdoor"]
  },
  {
    name: "Digital Alarm Clock",
    category: "Electronics",
    description: "Smart alarm clock with sunrise simulation",
    image_url: "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 69.99,
    tags: ["clock", "alarm", "digital", "smart"]
  },
  {
    name: "Painting Canvas",
    category: "Art Supplies",
    description: "Stretched canvas set for painting",
    image_url: "https://images.pexels.com/photos/1266808/pexels-photo-1266808.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 29.99,
    tags: ["canvas", "painting", "art", "supplies"]
  },
  {
    name: "Desk Organizer",
    category: "Stationery",
    description: "Bamboo desk organizer with compartments",
    image_url: "https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 34.99,
    tags: ["organizer", "desk", "bamboo", "storage"]
  },
  {
    name: "Cotton Bed Sheets",
    category: "Bedding",
    description: "Queen size 100% cotton sheet set",
    image_url: "https://images.pexels.com/photos/6969867/pexels-photo-6969867.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 79.99,
    tags: ["sheets", "bedding", "cotton", "bedroom"]
  },
  {
    name: "Wall Art Print",
    category: "Home Decor",
    description: "Abstract art print with frame",
    image_url: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 59.99,
    tags: ["art", "print", "wall", "decor"]
  },
  {
    name: "Travel Mug",
    category: "Accessories",
    description: "Insulated stainless steel travel mug",
    image_url: "https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 24.99,
    tags: ["mug", "travel", "insulated", "coffee"]
  },
  {
    name: "Reading Lamp",
    category: "Lighting",
    description: "Adjustable LED reading light",
    image_url: "https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 44.99,
    tags: ["lamp", "reading", "LED", "lighting"]
  },
  {
    name: "Decorative Bowl",
    category: "Home Decor",
    description: "Handcrafted ceramic decorative bowl",
    image_url: "https://images.pexels.com/photos/6207742/pexels-photo-6207742.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 39.99,
    tags: ["bowl", "ceramic", "decor", "handmade"]
  },
  {
    name: "Sports Duffel Bag",
    category: "Accessories",
    description: "Large capacity gym duffel bag",
    image_url: "https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 54.99,
    tags: ["bag", "duffel", "sports", "gym"]
  },
  {
    name: "Essential Oil Diffuser",
    category: "Home Decor",
    description: "Ultrasonic aromatherapy diffuser",
    image_url: "https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 49.99,
    tags: ["diffuser", "aromatherapy", "essential oils", "wellness"]
  },
  {
    name: "Resistance Bands",
    category: "Sports",
    description: "Set of 5 exercise resistance bands",
    image_url: "https://images.pexels.com/photos/3838389/pexels-photo-3838389.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 29.99,
    tags: ["resistance bands", "exercise", "fitness", "workout"]
  },
  {
    name: "Ceramic Dinner Bowls",
    category: "Kitchenware",
    description: "Set of 4 handmade ceramic bowls",
    image_url: "https://images.pexels.com/photos/6207714/pexels-photo-6207714.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 59.99,
    tags: ["bowls", "ceramic", "dining", "kitchenware"]
  },
  {
    name: "Hanging Plant Holder",
    category: "Home Decor",
    description: "Macrame hanging plant holder",
    image_url: "https://images.pexels.com/photos/7498243/pexels-photo-7498243.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 24.99,
    tags: ["plant holder", "macrame", "decor", "hanging"]
  },
  {
    name: "Wireless Charging Pad",
    category: "Electronics",
    description: "Fast wireless charging pad for smartphones",
    image_url: "https://images.pexels.com/photos/4195325/pexels-photo-4195325.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 39.99,
    tags: ["charger", "wireless", "smartphone", "electronics"]
  },
  {
    name: "Shoe Rack",
    category: "Furniture",
    description: "3-tier bamboo shoe rack organizer",
    image_url: "https://images.pexels.com/photos/4506270/pexels-photo-4506270.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 44.99,
    tags: ["shoe rack", "organizer", "bamboo", "storage"]
  }
];

export async function seedProducts() {
  try {
    const { data: existingProducts, error: fetchError } = await supabase
      .from('products')
      .select('id')
      .limit(1);

    if (fetchError) {
      throw fetchError;
    }

    if (existingProducts && existingProducts.length > 0) {
      console.log('Products already seeded');
      return { success: true, message: 'Products already exist' };
    }

    const { error: insertError } = await supabase
      .from('products')
      .insert(sampleProducts);

    if (insertError) {
      throw insertError;
    }

    console.log('Successfully seeded 50 products');
    return { success: true, message: 'Products seeded successfully' };
  } catch (error) {
    console.error('Error seeding products:', error);
    return { success: false, error };
  }
}
