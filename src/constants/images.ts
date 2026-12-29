const unsplash = (id: string, w = 1400) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

// Only photos that show cleaning or a freshly cleaned workplace.
// Replace with photos of the Basic.Pro-Net team at work when available.
export const IMG = {
  // Pro in hi-vis running an industrial pressure surface cleaner: big, heavy-duty jobs
  hero: unsplash("photo-1718152421680-d1580e843cc9", 1200),
};

// "Notre différence" panels, same order as t.night.cards
export const NIGHT_IMG = [
  unsplash("photo-1603712725038-e9334ae8f39f", 1000), // cleaning at night
  unsplash("photo-1555396273-367ea4eb4db5", 1000), // restaurant ready for service
  unsplash("photo-1497215728101-856f4ea42174", 1000), // office before 9
  unsplash("photo-1558002038-1055907df827", 1000), // key access, zero disruption
];

// "Comment ça marche" steps, same order as t.methodSteps
export const STEP_IMG = [
  unsplash("photo-1521791136064-7986c2920216", 800), // we assess your needs
  unsplash("photo-1506784983877-45594efa4cbe", 800), // we set your schedule
  unsplash("photo-1585421514284-efb74c2b69ba", 800), // we clean
  unsplash("photo-1484480974693-6ca0a78fb36b", 800), // we check everything
];

// One photo per service card, same order as t.svc.items
export const SERVICE_IMG = [
  unsplash("photo-1497366811353-6870744d04b2", 800), // offices
  unsplash("photo-1517248135467-4c7edcad34c4", 800), // restaurants
  unsplash("photo-1580256081112-e49377338b7f", 800), // deep / commercial clean
  unsplash("photo-1556911220-bff31c812dba", 800), // residential
  unsplash("photo-1527515637462-cff94eecc1ac", 800), // carpets & windows
  unsplash("photo-1585421514738-01798e348b17", 800), // eco products
];
