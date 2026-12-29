const unsplash = (id: string, w = 1400) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

// Only photos that show cleaning or a freshly cleaned workplace.
// Replace with photos of the Basic.Pro-Net team at work when available.
export const IMG = {
  hero: unsplash("photo-1581578731548-c64695cc6952", 1200),
  office: unsplash("photo-1628177142898-93e36e4e3a50", 1400),
};

// One photo per service card, same order as t.svc.items
export const SERVICE_IMG = [
  unsplash("photo-1497366811353-6870744d04b2", 800), // offices
  unsplash("photo-1517248135467-4c7edcad34c4", 800), // restaurants
  unsplash("photo-1580256081112-e49377338b7f", 800), // deep / commercial clean
  unsplash("photo-1556911220-bff31c812dba", 800), // residential
  unsplash("photo-1527515637462-cff94eecc1ac", 800), // carpets & windows
  unsplash("photo-1585421514738-01798e348b17", 800), // eco products
];
