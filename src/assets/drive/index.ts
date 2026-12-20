// Photos live in public/images so the site works on any host, not just Lovable.
const d1 = { url: '/images/drive/d1.jpg' };
const d3 = { url: '/images/drive/d3.jpg' };
const d4 = { url: '/images/drive/d4.jpg' };
const d5 = { url: '/images/drive/d5.jpg' };
const d6 = { url: '/images/drive/d6.jpg' };
const d7 = { url: '/images/drive/d7.jpg' };
const d8 = { url: '/images/drive/d8.jpg' };
const d9 = { url: '/images/drive/d9.jpg' };
const d10 = { url: '/images/drive/d10.jpg' };
const d11 = { url: '/images/drive/d11.jpg' };
const d12 = { url: '/images/drive/d12.jpg' };
const d13 = { url: '/images/drive/d13.jpg' };
const d14 = { url: '/images/drive/d14.jpg' };
const d19 = { url: '/images/drive/d19.jpg' };
const d20 = { url: '/images/drive/d20.jpg' };

// Categorised so pages can pick images matching the copy.
// d18 is the studio logo and intentionally excluded from portfolio grids.
export const drive = {
  d1: d1.url, d3: d3.url, d4: d4.url, d5: d5.url, d6: d6.url,
  d7: d7.url, d8: d8.url, d9: d9.url, d10: d10.url, d11: d11.url,
  d12: d12.url, d13: d13.url, d14: d14.url, d19: d19.url, d20: d20.url,
};

// Residential / living / bedroom / hallway shots
export const residentialImages: string[] = [
  d1.url, d3.url, d4.url, d5.url, d6.url, d13.url, d14.url, d19.url, d20.url,
];

// Office / workstation / display shelf shots
export const commercialImages: string[] = [
  d7.url, d8.url, d9.url, d10.url, d11.url, d12.url,
];

export const driveImages: string[] = [...residentialImages, ...commercialImages];
