/* The person you look for. This is the ONLY file in the 3D game with his name, appearance, picture and links.
   To take him out: set enabled to false. The game becomes "Find the Photographer" with a made-up character,
   and the older hunt on the map page (which is about him) is hidden too.
   oldHunt: true keeps the older "Find" button on the map page; false hides it. Either way nothing is deleted. */
window.CAST_CONFIG = {
  enabled: true,
  oldHunt: true,
  person: {
    name: "Daniel Poe",
    short: "Poe",
    credit: "Daniel Poe · photographer",
    alt: "Cartoon of Daniel Poe: tousled sandy hair, short beard, open red plaid shirt, big yellow camera",
    links: [
      { label: "Instagram @dannyp323", url: "https://www.instagram.com/dannyp323/" },
      { label: "Portraits @danielpoephoto", url: "https://www.instagram.com/danielpoephoto/" },
      { label: "danielpoephoto.com", url: "https://www.danielpoephoto.com/" }
    ],
    tell: "Tousled hair, open red plaid shirt and a big yellow camera. All three.",
    look: { hair: "tousled", beard: true, plaid: true, openShirt: true, shirt: [0.50, 0.022, 0.026], pants: [0.05, 0.06, 0.09], skin: [0.44, 0.27, 0.19], hairColor: [0.27, 0.165, 0.075], yellowCamera: true }
  },
  /* fictional stand-in */
  fallback: {
    name: "the Photographer",
    short: "the photographer",
    credit: "The Photographer · a made-up character",
    alt: "Cartoon photographer: wide straw hat, green shirt, big yellow camera",
    links: [],
    tell: "Wide straw hat, green shirt and a big yellow camera. All three.",
    look: { hair: "bun", hat: "sun", beard: false, plaid: false, openShirt: false, shirt: [0.04, 0.24, 0.12], pants: [0.30, 0.27, 0.21], skin: [0.38, 0.22, 0.13], hairColor: [0.06, 0.035, 0.02], yellowCamera: true }
  }
};
window.CAST = window.CAST_CONFIG.enabled ? window.CAST_CONFIG.person : window.CAST_CONFIG.fallback;
