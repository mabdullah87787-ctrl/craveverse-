import { RoutePath } from '../types';

export interface PromoAd {
  id: string;
  title: string;
  shortLabel: string;
  category: string;
  caption: string;
  videoSrc: string;
  posterSrc: string;
  targetRoute: RoutePath;
}

/**
 * 15 unique, audio-stripped, edited TFC promotional ads.
 * Order: Restaurant tour first, Pizza second, savory & shakes next, then warm & chilled desserts.
 * Note: Duplicate Chicken Shawarma GIF excluded so it appears only once.
 */
export const PROMO_ADS: PromoAd[] = [
  {
    id: 'tfc-restaurant',
    title: 'The Food Corner Experience',
    shortLabel: 'Restaurant',
    category: 'Brand Film',
    caption: 'Warm hospitality, open-flame kitchen craft, and plates served piping hot.',
    videoSrc: '/videos/ads/tfc-restaurant.mp4',
    posterSrc: '/videos/ads/tfc-restaurant.jpg',
    targetRoute: '/about',
  },
  {
    id: 'friends-pizza',
    title: 'Cheese Pull Pizza Night',
    shortLabel: 'Pizza',
    category: 'Pizzas',
    caption: 'Hand-stretched sourdough crust baked hot with stretchy mozzarella and fresh basil.',
    videoSrc: '/videos/ads/friends-pizza.mp4',
    posterSrc: '/videos/ads/friends-pizza.jpg',
    targetRoute: '/offers',
  },
  {
    id: 'beef-burger-cheese',
    title: 'Molten Double Beef Burger',
    shortLabel: 'Beef Burger',
    category: 'Burgers',
    caption: 'Charred double patties drowned in slow-melting cheddar over toasted brioche.',
    videoSrc: '/videos/ads/beef-burger-cheese.mp4',
    posterSrc: '/videos/ads/beef-burger-cheese.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'chicken-shawarma',
    title: 'Grilled Chicken Shawarma',
    shortLabel: 'Shawarma',
    category: 'Wraps',
    caption: 'Smoky flame-grilled chicken tucked inside toasted flatbread with garlic sauce.',
    videoSrc: '/videos/ads/chicken-shawarma.mp4',
    posterSrc: '/videos/ads/chicken-shawarma.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'peri-peri-fries',
    title: 'Peri-Peri Crispy Fries',
    shortLabel: 'Fries',
    category: 'Sides',
    caption: 'Golden double-fried cuts dusted hot with bold peri-peri spice.',
    videoSrc: '/videos/ads/peri-peri-fries.mp4',
    posterSrc: '/videos/ads/peri-peri-fries.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'chocolate-shake',
    title: 'Fudge Chocolate Shake',
    shortLabel: 'Choco Shake',
    category: 'Drinks',
    caption: 'Thick chocolate swirl shake crowned with whipped cream and dark cocoa drizzle.',
    videoSrc: '/videos/ads/chocolate-shake.mp4',
    posterSrc: '/videos/ads/chocolate-shake.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'shake-duo',
    title: 'Choco & Strawberry Shake Duo',
    shortLabel: 'Shake Duo',
    category: 'Drinks',
    caption: 'Chilled chocolate and fresh strawberry milkshakes topped with rich syrup pours.',
    videoSrc: '/videos/ads/shake-duo.mp4',
    posterSrc: '/videos/ads/shake-duo.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'fudge-brownie',
    title: 'Sizzling Fudge Brownie',
    shortLabel: 'Brownie',
    category: 'Desserts',
    caption: 'Warm dark chocolate brownie topped with vanilla scoop, hot fudge, and curls.',
    videoSrc: '/videos/ads/fudge-brownie.mp4',
    posterSrc: '/videos/ads/fudge-brownie.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'lava-cake',
    title: 'Molten Chocolate Lava Cake',
    shortLabel: 'Lava Cake',
    category: 'Desserts',
    caption: 'Steaming soft chocolate cake split open to reveal warm flowing ganache.',
    videoSrc: '/videos/ads/lava-cake.mp4',
    posterSrc: '/videos/ads/lava-cake.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'chocolate-waffles',
    title: 'Chocolate Berry Waffles',
    shortLabel: 'Waffles',
    category: 'Desserts',
    caption: 'Crisp Belgian waffles crowned with vanilla ice cream, berries, and warm chocolate.',
    videoSrc: '/videos/ads/chocolate-waffles.mp4',
    posterSrc: '/videos/ads/chocolate-waffles.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'red-velvet-pastry',
    title: 'Red Velvet Cream Pastry',
    shortLabel: 'Red Velvet',
    category: 'Desserts',
    caption: 'Moist cocoa-crimson sponge layered with silky cream cheese frosting.',
    videoSrc: '/videos/ads/red-velvet-pastry.mp4',
    posterSrc: '/videos/ads/red-velvet-pastry.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'glazed-donuts',
    title: 'Glazed Donuts Trio',
    shortLabel: 'Donuts',
    category: 'Desserts',
    caption: 'Soft ring donuts dipped in dark chocolate, strawberry, and sprinkled vanilla glaze.',
    videoSrc: '/videos/ads/glazed-donuts.mp4',
    posterSrc: '/videos/ads/glazed-donuts.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'lotus-cheesecake',
    title: 'Lotus Biscoff Cheesecake',
    shortLabel: 'Cheesecake',
    category: 'Desserts',
    caption: 'Velvety baked cheesecake finished with warm Biscoff pour and biscuit crumble.',
    videoSrc: '/videos/ads/lotus-cheesecake.mp4',
    posterSrc: '/videos/ads/lotus-cheesecake.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'caramel-ice-cream',
    title: 'Caramel Toffee Scoop',
    shortLabel: 'Caramel',
    category: 'Desserts',
    caption: 'Silky ice cream scoops finished with warm golden caramel drizzle.',
    videoSrc: '/videos/ads/caramel-ice-cream.mp4',
    posterSrc: '/videos/ads/caramel-ice-cream.jpg',
    targetRoute: '/menu',
  },
  {
    id: 'cotton-candy-ice-cream',
    title: 'Cotton Candy Swirl Cone',
    shortLabel: 'Cotton Candy',
    category: 'Desserts',
    caption: 'Pastel soft-serve swirl loaded with crisp rainbow sprinkles in a waffle cone.',
    videoSrc: '/videos/ads/cotton-candy-ice-cream.mp4',
    posterSrc: '/videos/ads/cotton-candy-ice-cream.jpg',
    targetRoute: '/menu',
  },
];
