export interface SalesRecord {
  id: string;
  orderId: string;
  date: string; // ISO string
  year: number;
  month: number;
  day: number;
  customer: string;
  product: string;
  category: string;
  brand: string;
  region: string;
  country: string;
  state: string;
  city: string;
  salesRep: string;
  channel: string;
  paymentMode: string;
  segment: string;
  priority: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  sales: number;
  profit: number;
  status: 'Delivered' | 'Pending' | 'Processing' | 'Cancelled';
}

const CATEGORIES = ['Furniture', 'Office Supplies', 'Technology', 'Electronics', 'Fashion', 'Home Decor', 'Sports', 'Automotive'];
const CHANNELS = ['Online', 'Offline', 'Retail', 'Wholesale', 'Distributor', 'Marketplace'];
const PAYMENT_MODES = ['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Net Banking', 'Wallet'];
const SEGMENTS = ['Consumer', 'Corporate', 'Small Business', 'Enterprise', 'Government'];
const PRIORITIES = ['High', 'Medium', 'Low', 'Critical'];
const STATUSES: ('Delivered' | 'Pending' | 'Processing' | 'Cancelled')[] = ['Delivered', 'Pending', 'Processing', 'Cancelled'];

const BRANDS = [
  'TechPro', 'ElectroMax', 'OfficeStar', 'HomeElegance', 'SportFit', 
  'AutoParts+', 'ModaStyle', 'FurniCraft', 'NexGen', 'Optima',
  'Lumina', 'UrbanChic', 'Zenith', 'Apex', 'Titan',
  'Pulse', 'Vanguard', 'Pioneer', 'Horizon', 'Nova',
  'Echo', 'Oasis', 'Summit', 'Vortex', 'Crest',
  'Quantum', 'Aura', 'Matrix', 'Nexus', 'Velocity'
];

const REGIONS = ['North', 'South', 'East', 'West', 'Central', 'International'];
const COUNTRIES_BY_REGION: Record<string, string[]> = {
  'North': ['USA', 'Canada'],
  'South': ['USA', 'Mexico'],
  'East': ['USA', 'UK', 'Germany'],
  'West': ['USA', 'Australia'],
  'Central': ['USA', 'France'],
  'International': ['Japan', 'India', 'UK', 'Germany', 'France', 'Australia']
};

const STATES_BY_COUNTRY: Record<string, string[]> = {
  'USA': ['California', 'Texas', 'New York', 'Florida', 'Illinois'],
  'Canada': ['Ontario', 'Quebec', 'British Columbia'],
  'UK': ['England', 'Scotland', 'Wales'],
  'Germany': ['Bavaria', 'Berlin', 'Hesse'],
  'France': ['Ile-de-France', 'Provence', 'Normandy'],
  'Australia': ['New South Wales', 'Victoria', 'Queensland'],
  'Japan': ['Tokyo', 'Osaka', 'Kyoto'],
  'India': ['Maharashtra', 'Delhi', 'Karnataka'],
  'Mexico': ['Mexico City', 'Jalisco', 'Nuevo Leon']
};

const CITIES_BY_STATE: Record<string, string[]> = {
  'California': ['Los Angeles', 'San Francisco', 'San Diego'],
  'Texas': ['Houston', 'Austin', 'Dallas'],
  'New York': ['New York City', 'Buffalo'],
  'Florida': ['Miami', 'Orlando'],
  'Illinois': ['Chicago', 'Springfield'],
  'Ontario': ['Toronto', 'Ottawa'],
  'Quebec': ['Montreal', 'Quebec City'],
  'British Columbia': ['Vancouver', 'Victoria'],
  'England': ['London', 'Manchester'],
  'Scotland': ['Edinburgh', 'Glasgow'],
  'Wales': ['Cardiff', 'Swansea'],
  'Bavaria': ['Munich', 'Nuremberg'],
  'Berlin': ['Berlin'],
  'Hesse': ['Frankfurt', 'Wiesbaden'],
  'Ile-de-France': ['Paris', 'Versailles'],
  'Provence': ['Marseille', 'Nice'],
  'Normandy': ['Rouen', 'Caen'],
  'New South Wales': ['Sydney', 'Newcastle'],
  'Victoria': ['Melbourne', 'Geelong'],
  'Queensland': ['Brisbane', 'Gold Coast'],
  'Tokyo': ['Tokyo', 'Yokohama'],
  'Osaka': ['Osaka', 'Sakai'],
  'Kyoto': ['Kyoto', 'Uji'],
  'Maharashtra': ['Mumbai', 'Pune'],
  'Delhi': ['New Delhi'],
  'Karnataka': ['Bangalore', 'Mysore'],
  'Mexico City': ['Mexico City'],
  'Jalisco': ['Guadalajara'],
  'Nuevo Leon': ['Monterrey']
};

const SALES_REPS = Array.from({ length: 25 }, (_, i) => `Rep ${i + 1}`);
const CUSTOMERS = Array.from({ length: 200 }, (_, i) => `Customer ${i + 1}`);
const PRODUCTS = CATEGORIES.flatMap(cat => 
  Array.from({ length: 15 }, (_, i) => ({
    name: `${cat} Product ${i + 1}`,
    category: cat,
    basePrice: 10 + Math.random() * 990
  }))
);

const randomChoice = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

function generateData(): SalesRecord[] {
  const records: SalesRecord[] = [];
  const TOTAL_RECORDS = 10000;
  
  for (let i = 0; i < TOTAL_RECORDS; i++) {
    const year = randomChoice([2021, 2022, 2023, 2024, 2025]);
    // Seasonal bias: Q4 has higher chance
    const month = Math.random() > 0.7 ? randomInt(10, 12) : randomInt(1, 9);
    const day = randomInt(1, 28);
    const date = new Date(year, month - 1, day).toISOString();
    
    const productDef = randomChoice(PRODUCTS);
    const category = productDef.category;
    const basePrice = productDef.basePrice;
    
    const region = randomChoice(REGIONS);
    const country = randomChoice(COUNTRIES_BY_REGION[region]);
    const state = randomChoice(STATES_BY_COUNTRY[country] || ['Unknown State']);
    const city = randomChoice(CITIES_BY_STATE[state] || ['Unknown City']);
    
    const quantity = randomInt(1, 20);
    const discount = Math.random() > 0.5 ? Number((Math.random() * 0.3).toFixed(2)) : 0;
    const unitPrice = basePrice * (1 + (year - 2021) * 0.05); // Price increases each year
    const sales = quantity * unitPrice * (1 - discount);
    
    // Profit margin varies by category
    let margin = 0.2;
    if (category === 'Technology') margin = 0.4;
    if (category === 'Furniture') margin = 0.15;
    if (category === 'Electronics') margin = 0.3;
    
    // Sometimes negative profit (loss)
    const profit = Math.random() > 0.95 ? -sales * 0.1 : sales * margin;

    records.push({
      id: `ORD-${year}-${i.toString().padStart(5, '0')}`,
      orderId: `ORD-${year}-${i.toString().padStart(5, '0')}`,
      date,
      year,
      month,
      day,
      customer: randomChoice(CUSTOMERS),
      product: productDef.name,
      category,
      brand: randomChoice(BRANDS),
      region,
      country,
      state,
      city,
      salesRep: randomChoice(SALES_REPS),
      channel: randomChoice(CHANNELS),
      paymentMode: randomChoice(PAYMENT_MODES),
      segment: randomChoice(SEGMENTS),
      priority: Math.random() > 0.9 ? 'Critical' : randomChoice(PRIORITIES.filter(p => p !== 'Critical')),
      quantity,
      unitPrice,
      discount,
      sales,
      profit,
      status: Math.random() > 0.1 ? 'Delivered' : randomChoice(STATUSES)
    });
  }
  
  return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Generate once
export const mockData = generateData();
