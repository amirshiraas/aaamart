/**
 * The product list. Prices are in rupees and match the "AAA Mart LK - Products and Sales" sheet.
 * The server also reads this file, so customers can never change a price from the browser.
 *
 * To add a product photo: save it as src/assets/products/<CODE>.jpg (e.g. AM-001.jpg).
 */
export const categories = [
  { slug: 'kitchen-appliances', name: 'Kitchen Appliances', blurb: 'Waffles, donuts, noodles, chopping' },
  { slug: 'kitchen-tools', name: 'Kitchen Tools', blurb: 'Peelers, spinners, measuring' },
  { slug: 'cleaning-bath', name: 'Cleaning & Bath', blurb: 'Soap, brushes, shower' },
  { slug: 'home-fixes', name: 'Home Fixes', blurb: 'Tapes, seals, hooks' },
  { slug: 'car-outdoor', name: 'Car & Outdoor', blurb: 'Washing, spraying, lighting' },
  { slug: 'family-pets', name: 'Family & Pets', blurb: 'Kids, comfort, cats and dogs' },
] as const

export type CategorySlug = (typeof categories)[number]['slug']

export interface Product {
  code: string
  slug: string
  name: string
  price: number
  category: CategorySlug
  description: string
  /** Extra words customers might search for */
  keywords: string
  featured?: boolean
}

export const products: Product[] = [
  { code: 'AM-001', slug: 'soap-pump', name: 'Soap Pump', price: 550, category: 'cleaning-bath', description: 'A pump dispenser for dish soap or hand wash. Keeps the sink tidy and gives you just enough each time.', keywords: 'dispenser dishwash liquid sink' },
  { code: 'AM-002', slug: 'mini-donut-maker', name: '3 Mini Donut Maker', price: 2150, category: 'kitchen-appliances', description: 'Makes three mini donuts at a time. Pour in the batter, close the lid and let it cook.', keywords: 'doughnut baking snack', featured: true },
  { code: 'AM-003', slug: 'silen-sandwich-maker', name: 'Silen Sandwich Maker', price: 3500, category: 'kitchen-appliances', description: 'Toasted sandwiches at home for breakfast, school lunches and quick evening snacks.', keywords: 'toaster toast bread breakfast' },
  { code: 'AM-004', slug: 'heart-mini-waffle-maker', name: 'Heart Shape Mini Waffle Maker', price: 2500, category: 'kitchen-appliances', description: 'A compact waffle maker that turns out heart-shaped waffles. A sweet gift, too.', keywords: 'breakfast gift love baking', featured: true },
  { code: 'AM-005', slug: 'fixed-plate-waffle-maker', name: 'Fixed Plate Waffle Maker', price: 3950, category: 'kitchen-appliances', description: 'A full-size waffle maker with fixed plates for family breakfasts and weekend treats.', keywords: 'breakfast baking' },
  { code: 'AM-006', slug: 'u-shaped-brush', name: 'U-Shaped 3-in-1 Brush (single)', price: 250, category: 'cleaning-bath', description: 'A curved cleaning brush that scrubs the inside, the outside and the rim in one go.', keywords: 'cup bottle glass scrub cleaner' },
  { code: 'AM-006-3', slug: 'u-shaped-brush-3-pack', name: 'U-Shaped 3-in-1 Brush (3-pack)', price: 550, category: 'cleaning-bath', description: 'Three U-shaped 3-in-1 brushes for less than buying them one by one. Keep one at every sink.', keywords: 'cup bottle glass scrub cleaner pack bundle' },
  { code: 'AM-007', slug: 'solar-cctv-light', name: 'Solar CCTV Light', price: 1350, category: 'car-outdoor', description: 'A solar-powered, CCTV-style light for gates, gardens and entrances. Charges from the sun.', keywords: 'security lamp garden gate camera', featured: true },
  { code: 'AM-008', slug: 'bbq-oil-spray', name: 'BBQ Oil Spray', price: 500, category: 'kitchen-tools', description: 'Sprays a light, even coat of oil on grills, pans and salads, so you use less of it.', keywords: 'bottle cooking barbecue grill mist' },
  { code: 'AM-009', slug: 'cloud-soap-box', name: 'Cloud Soap Box with Hooks', price: 250, category: 'cleaning-bath', description: 'A cloud-shaped soap holder with hooks underneath for loofahs, brushes and towels.', keywords: 'bathroom holder dish' },
  { code: 'AM-010', slug: 'measuring-spoon-set', name: '6 Pcs Measuring Spoon Set', price: 300, category: 'kitchen-tools', description: 'Six measuring spoons for baking and cooking, so every recipe comes out right.', keywords: 'baking cups teaspoon tablespoon' },
  { code: 'AM-011', slug: 'silicone-shower-mat', name: 'Silicone Shower Mat', price: 1000, category: 'cleaning-bath', description: 'A soft silicone mat for the shower floor that also gives your feet a scrub.', keywords: 'bathroom foot scrubber' },
  { code: 'AM-012', slug: 'space-pet-backpack', name: 'Space Pet Backpack', price: 3350, category: 'family-pets', description: 'A breathable carrier with a clear window for cats and dogs. They see out, you keep both hands free.', keywords: 'cat dog carrier travel bag transparent', featured: true },
  { code: 'AM-013', slug: 'nano-double-sided-tape', name: 'Nano Double Sided Tape', price: 350, category: 'home-fixes', description: 'Clear double-sided tape for frames, mats and small household jobs.', keywords: 'sticky adhesive glue' },
  { code: 'AM-014', slug: 'high-pressure-spray-nozzle', name: 'High Pressure Spray Nozzle', price: 650, category: 'car-outdoor', description: 'Fits your garden hose for a stronger jet on cars, floors and driveways.', keywords: 'hose water garden car wash' },
  { code: 'AM-015', slug: 'silicone-shoe-cover', name: 'Silicone Shoe Cover', price: 450, category: 'car-outdoor', description: 'Stretchy silicone covers that keep rain and mud off your shoes. Rinse and use again.', keywords: 'rain waterproof monsoon' },
  { code: 'AM-016', slug: 'sink-sealing-tape', name: 'Sink Sealing Tape', price: 250, category: 'home-fixes', description: 'A sticky sealing strip for the gaps around sinks and counters.', keywords: 'waterproof kitchen bathroom adhesive' },
  { code: 'AM-017', slug: 'printed-waterproof-sink-tape', name: 'Printed Waterproof Sink Tape', price: 350, category: 'home-fixes', description: 'Waterproof sink tape with a printed design. Seals the gap and looks good doing it.', keywords: 'waterproof kitchen bathroom adhesive pattern' },
  { code: 'AM-018', slug: 'mesh-repair-tape', name: 'Mesh Repair Tape', price: 250, category: 'home-fixes', description: 'Self-adhesive mesh for patching holes in window and door screens. Keeps mosquitoes out.', keywords: 'mosquito net window screen patch' },
  { code: 'AM-019', slug: 'cordless-car-wash-gun', name: 'Cordless Car Wash Gun', price: 4450, category: 'car-outdoor', description: 'A portable high-pressure washer for cars, bikes and patios, with no power cord to drag around.', keywords: 'washer pressure vehicle bike', featured: true },
  { code: 'AM-020', slug: 'kids-inflatable-sofa', name: 'Kids Inflatable Sofa', price: 2850, category: 'family-pets', description: 'A light, blow-up seat just for the little ones. Deflates to store away.', keywords: 'children chair toy baby' },
  { code: 'AM-021', slug: 'rechargeable-noodle-maker', name: 'Rechargeable Noodle Maker', price: 6250, category: 'kitchen-appliances', description: 'Presses fresh noodles from your own dough. Rechargeable, so you can use it anywhere in the kitchen.', keywords: 'pasta string hoppers dough press', featured: true },
  { code: 'AM-022', slug: 'massage-slippers', name: 'Acupressure Massage Slippers', price: 2350, category: 'family-pets', description: 'Slippers with acupressure points on the sole that press gently as you walk around the house.', keywords: 'foot feet shoes comfort' },
  { code: 'AM-023', slug: 'retractable-door-hook', name: 'Retractable Door Hook Hanger', price: 1365, category: 'home-fixes', description: 'A stainless steel hanger for the back of a door. The hooks fold away when you don’t need them.', keywords: 'steel clothes towel hanging' },
  { code: 'AM-024', slug: 'vegetable-peeler-with-storage', name: 'Vegetable Peeler with Storage', price: 350, category: 'kitchen-tools', description: 'Peels fruit and vegetables, and catches the peel in its own container as you go.', keywords: 'fruit knife' },
  { code: 'AM-025', slug: 'pineapple-peeler-cutter', name: 'Pineapple Peeler Cutter', price: 550, category: 'kitchen-tools', description: 'Twist it down through a pineapple to peel, core and slice in one go.', keywords: 'fruit corer slicer', featured: true },
  { code: 'AM-026', slug: '4-in-1-electric-vegetable-cutter', name: '4-in-1 Electric Vegetable Cutter (Green)', price: 1550, category: 'kitchen-appliances', description: 'A handheld electric cutter that does four prep jobs, so the chopping goes faster.', keywords: 'chopper slicer onion garlic' },
  { code: 'AM-027', slug: 'easy-spin-vegetable-cutter', name: 'Easy Spin Vegetable Cutter', price: 600, category: 'kitchen-tools', description: 'Chop vegetables by hand with a quick spin. No electricity needed.', keywords: 'chopper manual onion' },
  { code: 'AM-028', slug: '2l-electric-food-chopper', name: '2L Electric Food Chopper', price: 2650, category: 'kitchen-appliances', description: 'A 2-litre electric chopper for onions, vegetables and bigger family batches.', keywords: 'blender grinder meat onion', featured: true },
  { code: 'AM-029', slug: 'mini-electric-chopper', name: 'Mini Electric Chopper (Pink)', price: 850, category: 'kitchen-appliances', description: 'A small pink electric chopper for garlic, chilli and ginger.', keywords: 'blender grinder garlic onion' },
]

const byCode = new Map(products.map((p) => [p.code, p]))
export const findProduct = (code: string) => byCode.get(code)
export const findProductBySlug = (slug: string) => products.find((p) => p.slug === slug)
export const categoryName = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!.name
