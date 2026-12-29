const unsplash = (id: string, w = 1400) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const IMG = {
  hero: unsplash("photo-1581578731548-c64695cc6952", 1200),
  night: unsplash("photo-1562564055-71e051d33c19"),
  why: unsplash("photo-1600880292203-757bb62b4baf", 1800),
  quote: unsplash("photo-1497366216548-37526070297c", 1200),
  contact: unsplash("photo-1486325212027-8081e485255e", 1800),
};
