// const arrwoFun = () => {
//   console.log("This is inside of function ");
// };

// arrwoFun();

// const arrow1 = (username) => "Welcome " + username;

// console.log(arrow1("RIzwan "));

// const obj = {
//   name: "Rizwan Ahmed",
//   age: function () {
//     return this.name;
//   }
// };

// console.log(obj.age())

// // const obj = {
// //   name: "Rizwan Ahmed",
// //   age:  ()=> {
// //     return this.name;
// //   }
// // };

// // console.log(obj.age())

const x = ["bana", "apple", "orange", "watermale", "mango"];

//ForOF ka loop
for (const i of x) {
  // console.log(i)
}

const y = x.forEach((i) => {
  // console.log(i)
  return i;
});

const h = x.map((i) => {
  return i;
});
// console.log(h)

const obj = {
  name: "Rizwan AHmed",
  age: 20,
  email: "irziwan@gamil.com",
  address: "BF housing scheme sariab road quetta",
};

for (const i in obj) {
  console.log(i + ": " + obj[i]);
}



const products = [
  { name: "Wireless Headphones", price: 59.99, category: "Electronics", description: "Bluetooth over-ear headphones with noise cancellation." },
  { name: "Running Shoes", price: 89.99, category: "Footwear", description: "Lightweight running shoes with breathable material." },
  { name: "Coffee Maker", price: 39.95, category: "Home Appliances", description: "12-cup drip coffee maker with auto shut-off." },
  { name: "Gaming Mouse", price: 29.99, category: "Electronics", description: "High-precision mouse with customizable RGB lighting." },
  { name: "Yoga Mat", price: 19.99, category: "Fitness", description: "Non-slip yoga mat with carrying strap." },
  { name: "Smartwatch", price: 149.99, category: "Electronics", description: "Fitness tracker and smartwatch with heart rate monitor." },
  { name: "Blender", price: 49.5, category: "Home Appliances", description: "High-speed blender with multiple speed settings." },
  { name: "Leather Wallet", price: 24.95, category: "Accessories", description: "Genuine leather wallet with RFID protection." },
  { name: "Office Chair", price: 129.99, category: "Furniture", description: "Ergonomic office chair with lumbar support." },
  { name: "Electric Kettle", price: 34.99, category: "Home Appliances", description: "1.7L fast-boil electric kettle with auto shut-off." },
  { name: "Tablet", price: 199.99, category: "Electronics", description: "10-inch tablet with 64GB storage and HD display." },
  { name: "Sneakers", price: 74.99, category: "Footwear", description: "Comfortable and stylish unisex sneakers." },
  { name: "LED Desk Lamp", price: 22.5, category: "Furniture", description: "Adjustable LED desk lamp with touch controls." },
  { name: "Wireless Charger", price: 18.99, category: "Electronics", description: "Qi-certified wireless charging pad for smartphones." },
  { name: "Water Bottle", price: 14.95, category: "Fitness", description: "Insulated stainless steel water bottle, 750ml." },
  { name: "Microwave Oven", price: 99.99, category: "Home Appliances", description: "700W microwave oven with digital display." },
  { name: "Laptop Stand", price: 27.99, category: "Accessories", description: "Adjustable aluminum laptop stand for desks." },
  { name: "T-Shirt", price: 12.99, category: "Clothing", description: "Cotton crew neck T-shirt, available in multiple colors." },
  { name: "Bluetooth Speaker", price: 44.95, category: "Electronics", description: "Portable speaker with deep bass and 10-hour battery." },
  { name: "Backpack", price: 59.99, category: "Accessories", description: "Water-resistant backpack with laptop compartment." },
  { name: "Toy Car", price: 17.49, category: "Toys", description: "Miniature toy car with pull-back action." },
  { name: "Hair Dryer", price: 35.99, category: "Beauty", description: "Ionic hair dryer with cool shot button." },
  { name: "Cookbook", price: 24.99, category: "Books", description: "Healthy recipes for everyday cooking." },
  { name: "Car Vacuum", price: 42.75, category: "Automotive", description: "Compact vacuum cleaner for cars." },
  { name: "Dog Leash", price: 16.49, category: "Pet Supplies", description: "Durable nylon leash with padded handle." },
  { name: "Camping Tent", price: 129.95, category: "Outdoor", description: "Waterproof 2-person camping tent." },
  { name: "Organic Honey", price: 9.99, category: "Grocery", description: "Raw organic honey, 500g jar." },
  { name: "Notebook", price: 4.99, category: "Stationery", description: "College-ruled spiral notebook, 100 pages." },
  { name: "Game Controller", price: 64.99, category: "Gaming", description: "Wireless controller compatible with most consoles." },
  { name: "Thermometer", price: 18.49, category: "Health", description: "Digital thermometer with fast reading." },
  { name: "Baby Stroller", price: 159.99, category: "Baby Products", description: "Lightweight stroller with reclining seat." },
  { name: "Guitar", price: 139.95, category: "Music", description: "Acoustic guitar with carrying case." },
  { name: "Hammer", price: 11.99, category: "Tools", description: "Steel claw hammer with rubber grip." },
  { name: "Face Cream", price: 27.49, category: "Beauty", description: "Hydrating face cream with SPF 30." },
  { name: "Sunglasses", price: 29.99, category: "Accessories", description: "Polarized sunglasses with UV protection." },
  { name: "E-book Reader", price: 119.95, category: "Electronics", description: "6-inch e-ink display reader with backlight." },
  { name: "Mountain Bike", price: 299.99, category: "Outdoor", description: "21-speed mountain bike with suspension fork." },
  { name: "Toolbox", price: 54.99, category: "Tools", description: "Portable toolbox with 60-piece tool set." },
  { name: "Lipstick", price: 12.49, category: "Beauty", description: "Long-lasting matte lipstick, various shades." },
  { name: "Cat Scratcher", price: 19.95, category: "Pet Supplies", description: "Cardboard cat scratcher with catnip." },
  { name: "Lawn Mower", price: 189.99, category: "Outdoor", description: "Electric push lawn mower with grass catcher." },
  { name: "Fitness Tracker", price: 79.99, category: "Fitness", description: "Activity tracker with heart rate monitor." },
  { name: "Instant Camera", price: 94.95, category: "Electronics", description: "Retro instant camera with film pack." },
  { name: "Dress Shirt", price: 39.99, category: "Clothing", description: "Slim-fit dress shirt, wrinkle-resistant." },
  { name: "Sofa Cover", price: 49.99, category: "Furniture", description: "Stretchable sofa cover for 3-seater." },
  { name: "Paint Set", price: 22.99, category: "Stationery", description: "Acrylic paint set with 24 vibrant colors." },
  { name: "Wireless Earbuds", price: 69.95, category: "Electronics", description: "Noise-cancelling wireless earbuds with case." },
  { name: "Rice Cooker", price: 39.99, category: "Home Appliances", description: "1.8L automatic rice cooker with steamer." },
  { name: "Drawing Tablet", price: 89.99, category: "Electronics", description: "Graphic drawing tablet with pen pressure." },
  { name: "Yoga Pants", price: 29.99, category: "Clothing", description: "High-waist yoga pants with tummy control." },
  { name: "Desk Organizer", price: 19.99, category: "Stationery", description: "Wooden desk organizer with drawer." },
  { name: "Waterproof Jacket", price: 64.95, category: "Clothing", description: "Windbreaker jacket with hood." },
  { name: "Electric Toothbrush", price: 39.5, category: "Health", description: "Rechargeable toothbrush with 3 modes." },
  { name: "Digital Scale", price: 24.99, category: "Home Appliances", description: "Bathroom scale with step-on technology." },
  { name: "Standing Desk", price: 219.99, category: "Furniture", description: "Adjustable height standing desk." },
  { name: "Running Shorts", price: 21.99, category: "Clothing", description: "Breathable running shorts with inner liner." },
  { name: "Makeup Kit", price: 49.99, category: "Beauty", description: "All-in-one makeup palette with brushes." },
  { name: "Dog Bed", price: 59.95, category: "Pet Supplies", description: "Orthopedic memory foam dog bed." },
]
products.push(
  { name: "Electric Screwdriver", price: 34.99, category: "Tools", description: "Cordless electric screwdriver with rechargeable battery." },
  { name: "Resistance Bands", price: 14.99, category: "Fitness", description: "Set of 5 resistance bands with different levels." },
  { name: "Bookshelf", price: 89.99, category: "Furniture", description: "5-tier wooden bookshelf for home or office." },
  { name: "Essential Oil Diffuser", price: 29.95, category: "Home Appliances", description: "Ultrasonic aroma diffuser with LED light." },
  { name: "Pet Carrier", price: 49.99, category: "Pet Supplies", description: "Airline-approved soft-sided pet travel bag." },
  { name: "Face Mask Set", price: 19.99, category: "Beauty", description: "Pack of 10 moisturizing and detox face masks." },
  { name: "Keyboard", price: 45.00, category: "Electronics", description: "Wireless mechanical keyboard with RGB backlight." },
  { name: "Frying Pan", price: 24.99, category: "Home Appliances", description: "Non-stick frying pan with ergonomic handle." },
  { name: "Fleece Jacket", price: 59.99, category: "Clothing", description: "Warm fleece jacket with zip pockets." },
  { name: "Graphic Novel", price: 18.99, category: "Books", description: "Best-selling graphic novel with full-color illustrations." },
  { name: "Ballet Flats", price: 39.99, category: "Footwear", description: "Comfortable ballet flats with memory foam insoles." },
  { name: "Push-Up Bars", price: 22.95, category: "Fitness", description: "Ergonomic push-up bars for home workouts." },
  { name: "Action Figure", price: 16.5, category: "Toys", description: "Collectible superhero action figure with accessories." },
  { name: "Cordless Hair Clippers", price: 49.99, category: "Beauty", description: "Rechargeable clippers for grooming and haircuts." },
  { name: "Notebook Cooler", price: 27.49, category: "Electronics", description: "Cooling pad with dual fans for laptops." },
  { name: "USB Hub", price: 14.99, category: "Electronics", description: "4-port USB 3.0 hub for data and charging." },
  { name: "Adjustable Dumbbells", price: 149.99, category: "Fitness", description: "Pair of adjustable dumbbells with dial system." },
  { name: "Shoe Rack", price: 34.95, category: "Furniture", description: "3-tier metal shoe rack with non-slip shelves." },
  { name: "Winter Gloves", price: 19.95, category: "Clothing", description: "Insulated gloves with touchscreen fingertips." },
  { name: "Electric Griddle", price: 59.99, category: "Home Appliances", description: "Non-stick electric griddle with temperature control." },
  { name: "Noise Cancelling Earplugs", price: 12.49, category: "Health", description: "Reusable earplugs for sleep and travel." },
  { name: "Board Game", price: 39.95, category: "Toys", description: "Family board game for 2–6 players." },
  { name: "Car Phone Mount", price: 16.99, category: "Automotive", description: "Dashboard or windshield mount for smartphones." },
  { name: "Dog Chew Toy", price: 11.49, category: "Pet Supplies", description: "Durable chew toy for aggressive chewers." },
  { name: "Bluetooth Keyboard Case", price: 42.99, category: "Accessories", description: "Tablet case with built-in Bluetooth keyboard." },
  { name: "Electric Blanket", price: 69.99, category: "Home Appliances", description: "Heated blanket with 10 temperature settings." },
  { name: "Makeup Mirror", price: 29.95, category: "Beauty", description: "Lighted vanity mirror with magnification." },
  { name: "Planners & Organizers", price: 17.5, category: "Stationery", description: "Undated planner notebook with monthly tabs." },
  { name: "Car Seat Organizer", price: 25.99, category: "Automotive", description: "Multi-pocket car organizer for back seat." },
  { name: "Leather Belt", price: 19.95, category: "Accessories", description: "Classic leather belt with adjustable buckle." }
);

const btn = document.querySelector("#btn");
const categories = [...new Set(products.map((i) => i.category))];
categories.unshift('All')


categories.forEach((category) => {
  btn.innerHTML += `<li onclick="catgoryFun('${category}')" tabindex="0" class="focus:text-white hover:text-blue-500 cursor-pointer transition-colors duration-200 px-2 py-1 rounded">${category}</li>`;
});

console.log(categories);

const cantainer = document.querySelector("#cantainer");





function renderProducts(productList) {
  cantainer.innerHTML = '';
  productList.forEach((i) => {
    cantainer.innerHTML += `
      <div class="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 w-[303px]">
        <a href="#">
          <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">${i.name}</h5>
        </a>
        <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">${i.description}</p>
        <h3 class="text-white">Category: ${i.category}</h3>
        <h1 class="text-white py-2">Price: ${i.price} </h1>
        <a href="#" class="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
          Add to Cart
        </a>
      </div>
    `;
  });
}

// Usage:
renderProducts(products);











function catgoryFun(n) {
  if (n === 'All') {
    renderProducts(products);
  } else {
    const filtered = products.filter((i) => i.category === n);
    renderProducts(filtered);
  }
}



function searchBox() {
  const input = document.querySelector("#search").value.toLowerCase();
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(input)
  );
  renderProducts(filtered);
}