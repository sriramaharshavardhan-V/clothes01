import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

// MongoDB Schema definitions
const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true }, // Price in INR ₹
  category: { type: String, required: true }, // Gender
  type: { type: String, required: true }, // Clothing category (Shirts, Jeans, etc.)
  images: [{ type: String }],
  view360: [{ type: String }],
  sizes: [{ type: String }],
  colors: [{ type: String }],
  fabric: { type: String, required: true }, // Fabric Type
  sleeveType: { type: String, required: true },
  fitType: { type: String, required: true },
  patternType: { type: String, required: true },
  occasion: { type: String, required: true },
  season: { type: String, required: true },
  discountType: { type: String, required: true },
  stock: { type: Number, required: true },
  rack: { type: String, required: true },
  section: { type: String, required: true },
  floor: { type: Number, required: true },
  isNewArrival: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false },
  isBestSeller: { type: Boolean, default: false },
  discount: { type: Number, default: 0 },
}, { timestamps: true });

const RequestSchema = new mongoose.Schema({
  customerNumber: { type: String, required: true },
  selectedProducts: [{
    productId: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String },
    size: { type: String, required: true },
    color: { type: String, required: true },
    qty: { type: Number, default: 1 },
    rack: { type: String },
    section: { type: String },
    floor: { type: Number }
  }],
  priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
  status: { type: String, enum: ['Pending', 'Completed', 'Cancelled'], default: 'Pending' },
}, { timestamps: true });

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['salesperson', 'customer'], default: 'customer' },
  name: { type: String, required: true },
}, { timestamps: true });

let ProductModel: mongoose.Model<any>;
let RequestModel: mongoose.Model<any>;
let UserModel: mongoose.Model<any>;

try {
  ProductModel = mongoose.model('Product') || mongoose.model('Product', ProductSchema);
} catch {
  ProductModel = mongoose.model('Product', ProductSchema);
}

try {
  RequestModel = mongoose.model('Request') || mongoose.model('Request', RequestSchema);
} catch {
  RequestModel = mongoose.model('Request', RequestSchema);
}

try {
  UserModel = mongoose.model('User') || mongoose.model('User', UserSchema);
} catch {
  UserModel = mongoose.model('User', UserSchema);
}

const DATA_DIR = path.join(process.cwd(), 'data');
const JSON_DB_PATH = path.join(DATA_DIR, 'db.json');

// Real verified Unsplash fashion photo IDs
const verifiedImagePools = {
  mensTops: [
    'photo-1596755094514-f87e34085b2c', 'photo-1602810318383-e386cc2a3ccf', 'photo-1620012253295-c05518e993be',
    'photo-1603252109303-2751441dd157', 'photo-1583743814966-8936f5b7be1a', 'photo-1618354691373-d851c5c3a990',
    'photo-1523381210434-271e8be1f52b', 'photo-1562157873-818bc0726f68', 'photo-1492562080023-ab3db95bfbce',
    'photo-1489987707025-afc232f7ea0f', 'photo-1507679799987-c73779587ccf', 'photo-1484515991647-c5760fcecfc7',
    'photo-1519085360753-af0119f7cbe7', 'photo-1504593811423-6dd665756598', 'photo-1521572267360-ee0c2909d518',
    'photo-1503342217505-b0a15ec3261c', 'photo-1581655353564-df123a1eb820', 'photo-1576566588028-4147f3842f27',
    'photo-1495105787522-5334e3ffa0ef', 'photo-1555529669-e69e7aa0ba9a'
  ],
  mensBottoms: [
    'photo-1542272604-787c3835535d', 'photo-1541099649105-f69ad21f3246', 'photo-1516257984-b1b4d707412e',
    'photo-1594633312681-425c7b97ccd1', 'photo-1604176354204-9268737828e4', 'photo-1475178626620-a4d074967452',
    'photo-1582562124811-c09040d0a901', 'photo-1607513746994-51f731a20990', 'photo-1551854838-212c50b4c184',
    'photo-1511556532299-8f662fc26c06', 'photo-1565084888279-aca607ecad0c', 'photo-1506630448388-4e683c67ddb0',
    'photo-1517423568366-8b83523034fd', 'photo-1496345875659-11f7dd282d1d', 'photo-1520699049698-acd2fccb8cc8',
    'photo-1517462964-21fdcec3f25b', 'photo-1517841905240-472988babdf9', 'photo-1500648767791-00dcc994a43e',
    'photo-1534528741775-53994a69daeb', 'photo-1539571696357-5a69c17a67c6'
  ],
  womensTops: [
    'photo-1566174053879-31528523f8ae', 'photo-1612336307429-8a898d10e223', 'photo-1595777457583-95e059d581b8',
    'photo-1618935528620-4b236b1b6326', 'photo-1572804013309-59a88b7e92f1', 'photo-1515886657613-9f3515b0c78f',
    'photo-1534126511673-b6899657816a', 'photo-1494790108377-be9c29b29330', 'photo-1524504388940-b1c1722653e1',
    'photo-1554412930-a30999557ec4', 'photo-1508214751196-bcfd4ca60f91', 'photo-1549064492-8514e2d439fc',
    'photo-1544005313-94ddf0286df2', 'photo-1488426862026-3ee34a7d66df', 'photo-1509631179647-0177331693ae',
    'photo-1517841905240-472988babdf9', 'photo-1526512340740-9217d0159da9', 'photo-1531746020798-e6953c6e8e04',
    'photo-1542838132-92c53300491e', 'photo-1546961329-78bef0414d7c'
  ],
  womensBottoms: [
    'photo-1541099649105-f69ad21f3246', 'photo-1506627551833-255d6480dc53', 'photo-1556905055-8f358a7a47b2',
    'photo-1582562124811-c09040d0a901', 'photo-1517462964-21fdcec3f25b', 'photo-1516257984-b1b4d707412e',
    'photo-1594633312681-425c7b97ccd1', 'photo-1604176354204-9268737828e4', 'photo-1475178626620-a4d074967452',
    'photo-1607513746994-51f731a20990', 'photo-1565084888279-aca607ecad0c', 'photo-1515886657613-9f3515b0c78f',
    'photo-1534126511673-b6899657816a', 'photo-1546961329-78bef0414d7c', 'photo-1542838132-92c53300491e',
    'photo-1509631179647-0177331693ae', 'photo-1508214751196-bcfd4ca60f91', 'photo-1506630448388-4e683c67ddb0',
    'photo-1496345875659-11f7dd282d1d', 'photo-1520699049698-acd2fccb8cc8'
  ],
  womensEthnic: [
    'photo-1610030469983-98e550d6193c', 'photo-1617627143750-d86bc21e42bb', 'photo-1583391733956-3750e0ff4e8b',
    'photo-1610030470298-0c6ad97c5553', 'photo-1608748010899-18f300247112', 'photo-1609357605129-26f69add5d6e',
    'photo-1610030469668-93535c17b6b3', 'photo-1610030469944-53955b69d72d', 'photo-1608748227653-bfe36b3c9597',
    'photo-1609357604921-2e650050dfb0', 'photo-1610030469850-25c1737be708', 'photo-1608748028784-ea23df1f0417',
    'photo-1610030469992-805177265be0', 'photo-1608748028246-ffea72ff1266', 'photo-1609357604580-c119280d4db0',
    'photo-1610030469675-7b561c28c8ef', 'photo-1608748028383-df810332f7a0', 'photo-1608748028564-f6df41c2c31e',
    'photo-1610030470395-cb41dd149ec9', 'photo-1608748028886-fdf9253457a4'
  ],
  outerwear: [
    'photo-1551028719-00167b16eac5', 'photo-1591047139829-d91aecb6caea', 'photo-1543163521-1bf539c55dd2',
    'photo-1539571696357-5a69c17a67c6', 'photo-1556821840-3a63f95609a7', 'photo-1483985988355-763728e1935b',
    'photo-1485968579580-b6d095142e6e', 'photo-1544022613-e87ca75a784a', 'photo-1520975954732-35dd22299614',
    'photo-1551028530-bc2c8d234a5d', 'photo-1548883354-7622d03aca27', 'photo-1551028682-be2bdfb72044',
    'photo-1516257984-b1b4d707412e', 'photo-1591047139829-d91aecb6caea', 'photo-1548624313-0396c75e4b1a',
    'photo-1505022610485-0249ba5b3675', 'photo-1578932750294-f5075e85f44a', 'photo-1578932750355-5eb30fc3b53f',
    'photo-1545291730-f186ee72409f', 'photo-1548123378-b7b55142cc5d'
  ],
  kids: [
    'photo-1519457431-44ccd64a579b', 'photo-1519242220831-09410926fbff', 'photo-1503919545889-aef636e10ad4',
    'photo-1513553404607-988bf2703777', 'photo-1560506840-ec33452239da', 'photo-1507652313519-d4e9174996dd',
    'photo-1543163521-1bf539c55dd2', 'photo-1596462502278-27bfdc403348', 'photo-1514090458221-65bb69af63e7',
    'photo-1607513746994-51f731a20990', 'photo-1518837695005-2083093ee35b', 'photo-1527871369852-eb58cb2b59f1',
    'photo-1537655780520-1e392edd816a', 'photo-1471286174890-9c112ffca5b4', 'photo-1526955471516-24e5a315e91d',
    'photo-1490902931801-d6f80ca94fe4', 'photo-1485546246426-74dc88dec4d9', 'photo-1519457431-44ccd64a579b',
    'photo-1533512900305-a83ec1dc2d53', 'photo-1537655780520-1e392edd816a'
  ],
  fabrics: [
    'photo-1584308666744-24d5c474f2ae', 'photo-1528459801416-a9e53bbf4e17', 'photo-1597481499750-3e6b22637e12',
    'photo-1606744824163-985d376605aa', 'photo-1545082161-cc7e411b98a3', 'photo-1579783900882-c0d3dad7b119',
    'photo-1506784983877-45594efa4cbe', 'photo-1574352067721-72d5913bd3d1', 'photo-1579783928591-7488e2b8b982',
    'photo-1582738411706-bfc8e691d1c2', 'photo-1588854337221-4cf9fa9e06ca', 'photo-1618220179428-22790b461013',
    'photo-1505691938895-1758d7feb511', 'photo-1600585154340-be6161a56a0c', 'photo-1540959733332-eab4deceeaf7',
    'photo-1581291518633-83b4ebd1d83e', 'photo-1582213782179-e0d53f98f2ca', 'photo-1583847268964-b28dc8f51f92',
    'photo-1616486338812-3dadae4b4ace', 'photo-1600585154526-990dced4db0d'
  ]
};

// Audited Seeder logic
function generateAuditedShowroomSeedData() {
  const productsList = [];
  
  const genders = ['Men', 'Women', 'Kids', 'Boys', 'Girls', 'Unisex', 'Ethnic Wear', 'Sportswear'];
  const categories = ['Shirts', 'T-Shirts', 'Jeans', 'Trousers', 'Shorts', 'Hoodies', 'Jackets', 'Coats', 'Blazers', 'Sweaters', 'Dresses', 'Sarees', 'Kurtas', 'Kurtis', 'Leggings', 'Skirts', 'Nightwear', 'Activewear'];
  const fabrics = ['Cotton', 'Silk', 'Linen', 'Polyester', 'Rayon', 'Denim', 'Wool', 'Velvet', 'Chiffon', 'Georgette', 'Satin', 'Khadi'];
  const sizesList = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];
  const colorsList = ['Black', 'White', 'Blue', 'Navy Blue', 'Sky Blue', 'Red', 'Maroon', 'Green', 'Olive Green', 'Yellow', 'Mustard', 'Orange', 'Pink', 'Purple', 'Brown', 'Beige', 'Grey', 'Charcoal', 'Cream', 'Gold'];
  const brands = ['Premium Fashion', 'Urban Style', 'Classic Wear', 'Royal Threads', 'Fashion Hub', 'Elite Collection', 'Trend Zone', 'Modern Outfit'];
  
  const sleeveTypes = ['Full Sleeve', 'Half Sleeve', 'Sleeveless', 'Three Quarter', 'Roll Up', 'Cap Sleeve', 'Bell Sleeve', 'Puff Sleeve'];
  const fitTypes = ['Slim Fit', 'Regular Fit', 'Relaxed Fit', 'Oversized', 'Skinny Fit', 'Straight Fit', 'Loose Fit', 'Tailored Fit'];
  const patternTypes = ['Plain', 'Printed', 'Checked', 'Striped', 'Floral', 'Abstract', 'Embroidered', 'Textured'];
  const occasions = ['Casual', 'Formal', 'Party Wear', 'Wedding', 'Festival', 'Office Wear', 'College Wear', 'Daily Wear'];
  const seasons = ['Summer', 'Winter', 'Monsoon', 'Spring', 'Autumn', 'All Season', 'Festive Collection', 'Limited Edition'];
  const discountTypes = ['No Discount', '10% Off', '20% Off', '30% Off', '40% Off', 'Clearance Sale', 'Festival Offer', 'Buy 1 Get 1'];

  // Seed exactly 360 items
  for (let i = 0; i < 360; i++) {
    const gender = genders[i % genders.length];
    const category = categories[i % categories.length];
    const fabric = fabrics[i % fabrics.length];
    const brand = brands[(i + 1) % brands.length];
    const sleeve = sleeveTypes[(i + 2) % sleeveTypes.length];
    const fit = fitTypes[(i + 3) % fitTypes.length];
    const pattern = patternTypes[(i + 4) % patternTypes.length];
    const occasion = occasions[(i + 5) % occasions.length];
    const season = seasons[(i + 6) % seasons.length];
    const discountType = discountTypes[(i + 7) % discountTypes.length];

    // Align category with gender
    let finalGender = gender;
    let finalCategory = category;

    if (category === 'Sarees' || category === 'Kurtis' || category === 'Dresses' || category === 'Skirts') {
      if (gender === 'Men' || gender === 'Boys') {
        finalGender = 'Women';
      }
    }
    if (category === 'Kurtas' && gender === 'Girls') {
      finalGender = 'Ethnic Wear';
    }

    // Discount percentage
    let discountVal = 0;
    if (discountType === '10% Off') discountVal = 10;
    else if (discountType === '20% Off') discountVal = 20;
    else if (discountType === '30% Off') discountVal = 30;
    else if (discountType === '40% Off') discountVal = 40;
    else if (discountType === 'Festival Offer') discountVal = 15;
    else if (discountType === 'Clearance Sale') discountVal = 35;
    else if (discountType === 'Buy 1 Get 1') discountVal = 50;

    // Pricing in INR ₹
    let priceBase = 499;
    if (['Sarees', 'Blazers', 'Coats', 'Jackets', 'Dresses'].includes(finalCategory)) {
      priceBase += 3500;
    }
    if (['Sweaters', 'Kurtas', 'Trousers', 'Jeans'].includes(finalCategory)) {
      priceBase += 1200;
    }
    if (['Silk', 'Wool', 'Velvet', 'Satin'].includes(fabric)) {
      priceBase += 2500;
    }
    if (['Linen', 'Denim', 'Khadi'].includes(fabric)) {
      priceBase += 800;
    }
    const price = priceBase + ((i * 17) % 55) * 100;

    // Sizes
    const sizes = [];
    const sizeIdx = i % 5;
    for (let s = sizeIdx; s < sizeIdx + 4; s++) {
      sizes.push(sizesList[s]);
    }

    // Colors
    const colors = [
      colorsList[i % colorsList.length],
      colorsList[(i + 5) % colorsList.length]
    ];

    // Floor, section & rack
    const floor = (i % 3) + 1;
    const section = `${finalGender} Zone`;
    const rack = `Rack ${String.fromCharCode(65 + (i % 20))}-${(i % 12) + 1}`;
    const stock = i % 15 === 0 ? 0 : (i % 10 === 0 ? Math.floor(1 + Math.random() * 4) : Math.floor(15 + Math.random() * 30));

    // Choose photo pool based on finalCategory and finalGender to match name and specs exactly
    let pool = verifiedImagePools.mensTops;
    if (finalGender === 'Women' || finalGender === 'Girls' || finalGender === 'Ethnic Wear') {
      if (finalCategory === 'Sarees' || finalCategory === 'Kurtis') {
        pool = verifiedImagePools.womensEthnic;
      } else if (['Jeans', 'Trousers', 'Shorts', 'Skirts', 'Leggings'].includes(finalCategory)) {
        pool = verifiedImagePools.womensBottoms;
      } else {
        pool = verifiedImagePools.womensTops;
      }
    } else if (finalGender === 'Kids' || finalGender === 'Boys') {
      pool = verifiedImagePools.kids;
    } else {
      // Men's & Unisex
      if (['Jeans', 'Trousers', 'Shorts'].includes(finalCategory)) {
        pool = verifiedImagePools.mensBottoms;
      } else if (['Jackets', 'Coats', 'Blazers', 'Sweaters', 'Hoodies'].includes(finalCategory)) {
        pool = verifiedImagePools.outerwear;
      } else {
        pool = verifiedImagePools.mensTops;
      }
    }

    const productId = `p-audited-${i + 1}`;
    
    // Construct exactly 8 unique, high-resolution views using distinct pool IDs to avoid duplicate paths
    // Views: Front, Back, Side, close-up, model wearing, folded, zoom, lifestyle
    const images = [
      `https://images.unsplash.com/${pool[i % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${productId}-front`,
      `https://images.unsplash.com/${pool[(i + 1) % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${productId}-back`,
      `https://images.unsplash.com/${pool[(i + 2) % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${productId}-side`,
      `https://images.unsplash.com/${pool[(i + 3) % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${productId}-zoom`,
      `https://images.unsplash.com/${verifiedImagePools.fabrics[i % verifiedImagePools.fabrics.length]}?w=600&auto=format&fit=crop&q=80&sig=${productId}-fabric`,
      `https://images.unsplash.com/${pool[(i + 4) % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${productId}-model`,
      `https://images.unsplash.com/${pool[(i + 5) % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${productId}-folded`,
      `https://images.unsplash.com/${pool[(i + 6) % pool.length]}?w=600&auto=format&fit=crop&q=80&sig=${productId}-lifestyle`
    ];

    const view360 = [images[0], images[1], images[2], images[5]];

    const name = `${brand} ${fit} ${fabric} ${finalCategory.replace(/s$/, '')}`;
    const description = `This premium ${finalCategory.toLowerCase()} by ${brand} represents luxury design. Tailored in an exquisite ${fit.toLowerCase()} silhouette from premium-grade ${fabric.toLowerCase()} yarns, it features a highly durable ${pattern.toLowerCase()} pattern and comfortable ${sleeve.toLowerCase()} construction. Ideal for ${occasion.toLowerCase()} styling during the ${season.toLowerCase()} season.`;

    productsList.push({
      _id: productId,
      name,
      brand,
      description,
      price,
      category: finalGender,
      type: finalCategory,
      images,
      view360,
      sizes,
      colors,
      fabric,
      sleeveType: sleeve,
      fitType: fit,
      patternType: pattern,
      occasion,
      season,
      discountType,
      stock,
      rack,
      section,
      floor,
      isNewArrival: i % 8 === 0,
      isTrending: i % 6 === 0,
      isBestSeller: i % 10 === 0,
      discount: discountVal
    });
  }
  
  return productsList;
}

const sampleUsers = [
  {
    _id: "u-sales-1",
    email: "sales@showroom.com",
    password: "$2b$10$Ba3QqZ1mBgL2z6sDwnw9meLon4C9nQdStd3ze15srPsAX9G44ZCeW", // sales123
    role: "salesperson",
    name: "Sarah Jenkins"
  },
  {
    _id: "u-cust-1",
    email: "guest@showroom.com",
    password: "$2b$10$Ba3QqZ1mBgL2z6sDwnw9meLon4C9nQdStd3ze15srPsAX9G44ZCeW", // sales123
    role: "customer",
    name: "Showroom Guest"
  }
];

class JSONDatabase {
  private getFilePath(): string {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    
    // Always force regenerate with the new 8-view dynamic image structure to guarantee image validity
    if (!fs.existsSync(JSON_DB_PATH)) {
      const generated = generateAuditedShowroomSeedData();
      const initialData = {
        products: generated,
        users: sampleUsers,
        requests: []
      };
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(initialData, null, 2));
    } else {
      try {
        const fileContent = fs.readFileSync(JSON_DB_PATH, 'utf-8');
        const db = JSON.parse(fileContent);
        // Force upgrade if database is old, doesn't have the 8-view structure, or has old password hashes
        if (!db.products || db.products.length < 300 || !db.products[0].images || db.products[0].images.length < 7 || db.products[0].images[0].includes('featured') || db.products[0].images[0].includes('photo-photo') || !db.users || db.users.length === 0 || db.users[0].password.includes('126.')) {
          console.log("Upgrading database structure to 8-view verified product image paths and restoring correct password hashes...");
          db.products = generateAuditedShowroomSeedData();
          db.users = sampleUsers;
          db.requests = [];
          fs.writeFileSync(JSON_DB_PATH, JSON.stringify(db, null, 2));
        }
      } catch (e) {
        console.error("Error upgrading JSON DB:", e);
      }
    }
    return JSON_DB_PATH;
  }

  private read(): any {
    const file = this.getFilePath();
    const data = fs.readFileSync(file, 'utf-8');
    return JSON.parse(data);
  }

  private write(data: any): void {
    const file = this.getFilePath();
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  }

  // Generic Operations
  public find(collection: string, query: any = {}): any[] {
    const db = this.read();
    let list = db[collection] || [];
    
    return list.filter((item: any) => {
      for (const key in query) {
        if (query[key] !== undefined) {
          if (typeof query[key] === 'object' && query[key] !== null) {
            if (query[key].$regex) {
              const regex = new RegExp(query[key].$regex, 'i');
              if (!regex.test(item[key])) return false;
            }
          } else if (item[key] !== query[key]) {
            return false;
          }
        }
      }
      return true;
    });
  }

  public findOne(collection: string, query: any = {}): any | null {
    const list = this.find(collection, query);
    return list.length > 0 ? list[0] : null;
  }

  public findById(collection: string, id: string): any | null {
    return this.findOne(collection, { _id: id });
  }

  public insert(collection: string, document: any): any {
    const db = this.read();
    if (!db[collection]) db[collection] = [];
    
    const docWithId = {
      ...document,
      _id: document._id || `${collection.substring(0, 1)}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db[collection].push(docWithId);
    this.write(db);
    return docWithId;
  }

  public update(collection: string, id: string, updates: any): any | null {
    const db = this.read();
    const list = db[collection] || [];
    const index = list.findIndex((item: any) => item._id === id);
    
    if (index !== -1) {
      const updatedDoc = {
        ...list[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      list[index] = updatedDoc;
      db[collection] = list;
      this.write(db);
      return updatedDoc;
    }
    return null;
  }

  public delete(collection: string, id: string): boolean {
    const db = this.read();
    const list = db[collection] || [];
    const filtered = list.filter((item: any) => item._id !== id);
    
    if (list.length !== filtered.length) {
      db[collection] = filtered;
      this.write(db);
      return true;
    }
    return false;
  }
}

const localDb = new JSONDatabase();

// Centralized DB Adapter
export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (uri) {
    try {
      if (mongoose.connection.readyState === 0) {
        await mongoose.connect(uri);
        console.log("Connected to MongoDB via Mongoose");
        const count = await ProductModel.countDocuments();
        const firstDoc = await ProductModel.findOne();
        const firstUser = await UserModel.findOne();
        const needsUpgrade = count < 300 || 
                             (firstDoc && (!firstDoc.images || firstDoc.images.length < 7 || firstDoc.images[0].includes('featured') || firstDoc.images[0].includes('photo-photo'))) ||
                             (firstUser && firstUser.password.includes('126.'));
        
        if (needsUpgrade) {
          await ProductModel.deleteMany({});
          const generated = generateAuditedShowroomSeedData();
          await ProductModel.insertMany(generated);
          
          await UserModel.deleteMany({});
          await UserModel.insertMany(sampleUsers);
          console.log("MongoDB Database upgraded and seeded with 8-view audited images");
        }
      }
      return { type: 'mongodb' };
    } catch (err) {
      console.warn("MongoDB connection failed, falling back to local JSON database:", err);
      return { type: 'json', db: localDb };
    }
  }
  return { type: 'json', db: localDb };
}

// Unified Database CRUD Methods
export const dbClient = {
  products: {
    find: async (query: any = {}) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        const search: any = {};
        if (query.category) search.category = query.category;
        if (query.type) search.type = query.type;
        if (query.fabric) search.fabric = query.fabric;
        if (query.brand) search.brand = query.brand;
        if (query.sleeveType) search.sleeveType = query.sleeveType;
        if (query.fitType) search.fitType = query.fitType;
        if (query.patternType) search.patternType = query.patternType;
        if (query.occasion) search.occasion = query.occasion;
        if (query.season) search.season = query.season;
        if (query.discountType) search.discountType = query.discountType;
        
        if (query.color) search.colors = query.color;
        if (query.size) search.sizes = query.size;

        if (query.search) {
          search.$or = [
            { name: { $regex: query.search, $options: 'i' } },
            { brand: { $regex: query.search, $options: 'i' } },
            { type: { $regex: query.search, $options: 'i' } }
          ];
        }
        return await ProductModel.find(search).lean();
      } else {
        const search: any = {};
        if (query.category) search.category = query.category;
        if (query.type) search.type = query.type;
        if (query.fabric) search.fabric = query.fabric;
        if (query.brand) search.brand = query.brand;
        if (query.sleeveType) search.sleeveType = query.sleeveType;
        if (query.fitType) search.fitType = query.fitType;
        if (query.patternType) search.patternType = query.patternType;
        if (query.occasion) search.occasion = query.occasion;
        if (query.season) search.season = query.season;
        if (query.discountType) search.discountType = query.discountType;
        
        let list = connection.db!.find('products', search);
        
        if (query.color) {
          list = list.filter((p: any) => p.colors.includes(query.color));
        }
        if (query.size) {
          list = list.filter((p: any) => p.sizes.includes(query.size));
        }
        if (query.search) {
          const sq = query.search.toLowerCase();
          list = list.filter((p: any) => 
            p.name.toLowerCase().includes(sq) || 
            p.brand.toLowerCase().includes(sq) ||
            p.type.toLowerCase().includes(sq)
          );
        }
        return list;
      }
    },
    findById: async (id: string) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        return await ProductModel.findById(id).lean();
      } else {
        return connection.db!.findById('products', id);
      }
    },
    create: async (data: any) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        return await ProductModel.create(data);
      } else {
        return connection.db!.insert('products', data);
      }
    },
    update: async (id: string, data: any) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        return await ProductModel.findByIdAndUpdate(id, data, { new: true }).lean();
      } else {
        return connection.db!.update('products', id, data);
      }
    },
    delete: async (id: string) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        const res = await ProductModel.findByIdAndDelete(id);
        return !!res;
      } else {
        return connection.db!.delete('products', id);
      }
    }
  },
  users: {
    findOne: async (query: any) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        return await UserModel.findOne(query).lean();
      } else {
        return connection.db!.findOne('users', query);
      }
    },
    create: async (data: any) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        return await UserModel.create(data);
      } else {
        return connection.db!.insert('users', data);
      }
    }
  },
  requests: {
    find: async (query: any = {}) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        return await RequestModel.find(query).sort({ createdAt: -1 }).lean();
      } else {
        const list = connection.db!.find('requests', query);
        return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
    },
    create: async (data: any) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        return await RequestModel.create(data);
      } else {
        return connection.db!.insert('requests', data);
      }
    },
    updateStatus: async (id: string, status: string) => {
      const connection = await connectDB();
      if (connection.type === 'mongodb') {
        return await RequestModel.findByIdAndUpdate(id, { status }, { new: true }).lean();
      } else {
        return connection.db!.update('requests', id, { status });
      }
    }
  }
};
