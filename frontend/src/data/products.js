import belgianTruffle from '../assets/images/cake-belgian-truffle.jpg'
import redVelvet from '../assets/images/cake-red-velvet.jpg'
import strawberryCream from '../assets/images/cake-strawberry-cream.jpg'
import blackForest from '../assets/images/cake-black-forest.jpg'
import lotusBiscoff from '../assets/images/cake-lotus-biscoff.jpg'
import blueberryCheesecake from '../assets/images/cake-blueberry-cheesecake.jpg'
import royalButterscotch from '../assets/images/cake-royal-butterscotch.jpg'
import chocolateFudge from '../assets/images/cake-chocolate-fudge.jpg'
import weddingCake from '../assets/images/cat-wedding.jpg'

export const SIZE_MULTIPLIERS = {
  '500g': 1,
  '1 kg': 1.8,
  '1.5 kg': 2.55,
  '2 kg': 3.25,
}

export const products = [
  {
    id: 'belgian-chocolate-truffle',
    name: 'Belgian Chocolate Truffle',
    category: 'Chocolate Cakes',
    flavour: 'Chocolate',
    price: 899,
    rating: 4.9,
    reviews: 214,
    badge: 'Bestseller',
    image: belgianTruffle,
    gallery: [belgianTruffle, chocolateFudge, blackForest, royalButterscotch],
    sizes: ['500g', '1 kg', '1.5 kg', '2 kg'],
    flavours: ['Dark Belgian 70%', 'Milk Chocolate', 'Hazelnut Truffle'],
    shortDescription: 'Silky 70% Belgian dark chocolate ganache layered over moist espresso-kissed sponge.',
    description:
      'Crafted from single-origin 70% Belgian couverture chocolate, our signature truffle cake features three plush layers of cocoa sponge drenched in velvety dark ganache and finished with hand-shaved chocolate curls and subtle edible gold leaf.',
  },
  {
    id: 'red-velvet-dream',
    name: 'Red Velvet Dream',
    category: 'Designer Cakes',
    flavour: 'Red Velvet',
    price: 999,
    rating: 4.9,
    reviews: 186,
    badge: 'Signature',
    image: redVelvet,
    gallery: [redVelvet, strawberryCream, weddingCake, lotusBiscoff],
    sizes: ['500g', '1 kg', '1.5 kg', '2 kg'],
    flavours: ['Classic Cream Cheese', 'White Chocolate Velvet', 'Raspberry Swirl'],
    shortDescription: 'Velvety crimson cocoa sponge paired with whipped Madagascar vanilla cream cheese frosting.',
    description:
      'An icon of timeless celebration. Our Red Velvet Dream balances delicate buttermilk cocoa crumb with tangy-sweet artisanal cream cheese frosting, crowned with fine velvet crumbs and champagne gold accents.',
  },
  {
    id: 'strawberry-fresh-cream',
    name: 'Strawberry Fresh Cream',
    category: 'Birthday Cakes',
    flavour: 'Strawberry',
    price: 799,
    rating: 4.8,
    reviews: 142,
    badge: 'Seasonal',
    image: strawberryCream,
    gallery: [strawberryCream, redVelvet, blueberryCheesecake, weddingCake],
    sizes: ['500g', '1 kg', '1.5 kg'],
    flavours: ['Fresh Strawberry Chantilly', 'Vanilla Berry', 'Rose & Strawberry'],
    shortDescription: 'Cloud-light Chantilly cream folded with sun-ripened strawberries and delicate sponge.',
    description:
      'Inspired by classic Parisian gateaux, our Strawberry Fresh Cream cake combines airy vanilla genoise with hand-whipped Chantilly cream, house-made strawberry compote, and fresh halved strawberries.',
  },
  {
    id: 'black-forest-classic',
    name: 'Black Forest Classic',
    category: 'Chocolate Cakes',
    flavour: 'Chocolate',
    price: 749,
    rating: 4.7,
    reviews: 168,
    badge: 'Classic',
    image: blackForest,
    gallery: [blackForest, belgianTruffle, chocolateFudge, strawberryCream],
    sizes: ['500g', '1 kg', '1.5 kg', '2 kg'],
    flavours: ['Classic Cherry', 'Double Dark Chocolate', 'Espresso Cherry'],
    shortDescription: 'Rich dark chocolate sponge, whipped cream, glossy Morello cherries, and chocolate shards.',
    description:
      'A refined tribute to the Schwarzwald heritage. Moist dark chocolate layers are brushed with cherry reduction, filled with lightly sweetened whipped cream and plump Morello cherries, then dressed in dark chocolate shards.',
  },
  {
    id: 'lotus-biscoff-delight',
    name: 'Lotus Biscoff Delight',
    category: 'Designer Cakes',
    flavour: 'Caramel',
    price: 1199,
    rating: 5.0,
    reviews: 243,
    badge: 'Most Loved',
    image: lotusBiscoff,
    gallery: [lotusBiscoff, royalButterscotch, belgianTruffle, redVelvet],
    sizes: ['500g', '1 kg', '1.5 kg', '2 kg'],
    flavours: ['Caramelized Biscoff', 'Salted Caramel Biscoff', 'Espresso Biscoff'],
    shortDescription: 'Warm spiced biscuit sponge dripping with golden caramelized cookie butter ganache.',
    description:
      'Indulge in pure caramelized comfort. Layered with silky cookie butter mascarpone cream, crowned with a glossy amber drip and whole crisp caramelized biscuits for an unforgettable crunch.',
  },
  {
    id: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    category: 'Cheesecakes',
    flavour: 'Berry',
    price: 1099,
    rating: 4.9,
    reviews: 129,
    badge: 'Artisan',
    image: blueberryCheesecake,
    gallery: [blueberryCheesecake, strawberryCream, weddingCake, lotusBiscoff],
    sizes: ['500g', '1 kg'],
    flavours: ['Baked Classic', 'Lemon Blueberry', 'Vanilla Bean'],
    shortDescription: 'Slow-baked velvety cheesecake on a buttery biscuit crust topped with wild blueberry compote.',
    description:
      'Silky, dense, and impeccably balanced. Our slow-baked cheesecake rests atop a toasted digestive butter crust and is finished generously with glossy house-simmered blueberry compote and fresh berries.',
  },
  {
    id: 'royal-butterscotch',
    name: 'Royal Butterscotch',
    category: 'Birthday Cakes',
    flavour: 'Caramel',
    price: 799,
    rating: 4.8,
    reviews: 154,
    badge: 'Favourite',
    image: royalButterscotch,
    gallery: [royalButterscotch, lotusBiscoff, weddingCake, chocolateFudge],
    sizes: ['500g', '1 kg', '1.5 kg', '2 kg'],
    flavours: ['Classic Praline', 'Salted Butterscotch', 'Almond Caramel'],
    shortDescription: 'Fluffy vanilla sponge layered with golden amber caramel and crunchy hazelnut praline.',
    description:
      'A celebration classic elevated to patisserie standards. Every slice delivers clouds of silky butterscotch cream, house-made amber caramel drip, and golden toasted hazelnut praline shards.',
  },
  {
    id: 'chocolate-fudge',
    name: 'Chocolate Fudge',
    category: 'Chocolate Cakes',
    flavour: 'Chocolate',
    price: 899,
    rating: 4.8,
    reviews: 175,
    badge: 'Rich',
    image: chocolateFudge,
    gallery: [chocolateFudge, belgianTruffle, blackForest, lotusBiscoff],
    sizes: ['500g', '1 kg', '1.5 kg', '2 kg'],
    flavours: ['Classic Fudge', 'Dark Espresso Fudge', 'Double Cocoa'],
    shortDescription: 'Decadent, dense chocolate fudge cake swirled in rich glossy cocoa fudge frosting.',
    description:
      'Pure chocolate bliss crafted for true devotees. Rich Dutch-process cocoa sponge meets thick, silky fudge buttercream, finished with delicate hand-piped swirls and a whisper of fine cocoa dust.',
  },
]

export const formatPrice = (amount) =>
  `₹${Number(amount).toLocaleString('en-IN')}`
