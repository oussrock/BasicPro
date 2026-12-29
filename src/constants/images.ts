const unsplash = (id: string, w = 1400) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

// Only photos that show cleaning or a freshly cleaned workplace.
// Replace with photos of the Basic.Pro-Net team at work when available.
export const IMG = {
  hero: unsplash("photo-1581578731548-c64695cc6952", 1200),
  office: unsplash("photo-1628177142898-93e36e4e3a50", 1400),
};
