// =============================================================================
//  ALL THE WORDS, LINKS AND PICTURES ON THE WEBSITE LIVE IN THIS FILE.
//
//  How to edit:
//   - Change the text between the "double quotes". Keep the quotes themselves.
//   - Keep the comma at the end of each line.
//   - Need quote marks inside your text? Use 'single' or “curly” quotes.
//   - Lines starting with // are notes like this one. The website ignores them.
//   - Save the file and the preview updates. If something's wrong, the page
//     shows a message saying exactly what to fix.
//
//  More examples (adding a video, a photo, a question...) are in EDITING.md.
// =============================================================================

export const site = {

  // ---------------------------------------------------------------------------
  //  BUSINESS BASICS - used all over the site and by Google
  // ---------------------------------------------------------------------------
  name: "Natasha the Barber",
  owner: "Natasha Lim",       // your real name - helps Google link the site to your YouTube channel
  logoText: "NATASHA",        // the word in the top-left corner
  // Your T monogram, shown next to the name. TEMP: made from a small JPEG - replace with a big
  // transparent PNG or SVG when available. Set to "" to show the name only.
  logoMark: "/images/logo-mark.png",            // dark version (share card)
  logoMarkLight: "/images/logo-mark-light.png", // light version (header, which is indigo)
  phone: "+1 647-227-9610",
  address: {
    street: "498 Queens Quay W",
    note: "Inside Duende Beauty Lounge",   // extra line to help people find you
    city: "Toronto",
    region: "ON",
    postal: "M5V 2Y3",
  },
  // Map pin for Google. On Google Maps, right-click the shop and click the numbers to copy them.
  // Leave as "" to leave it out.
  geo: { lat: "", lng: "" },

  // Links - paste the full address, starting with https://
  bookingUrl: "https://www.vagaro.com/tashbarbershop",
  youtubeUrl: "https://www.youtube.com/@TashTheBarber",
  instagramUrl: "https://www.instagram.com/tash_barbershop/",   // shown as @tash_barbershop in Visit + the footer
  siteUrl: "https://www.tashthebarber.com",   // the website's own address, no slash at the end

  // ---------------------------------------------------------------------------
  //  GOOGLE - the title and short description shown in search results
  // ---------------------------------------------------------------------------
  searchTitle: "Natasha the Barber | Harbourfront Barber in Toronto",
  searchDescription: "Independent barber on Toronto's Harbourfront. Fades, scissor cuts, beard sculpts. Watch Natasha on YouTube.",

  // ---------------------------------------------------------------------------
  //  NOTICE BAR - a strip across the very top, e.g. "Closed Dec 25-26".
  //  Leave as "" to hide it.
  // ---------------------------------------------------------------------------
  notice: "",

  // ---------------------------------------------------------------------------
  //  MENU - the links along the top of the page
  // ---------------------------------------------------------------------------
  menu: {
    watch: "Watch",
    about: "About",
    services: "Services",
    work: "Work",
    faq: "FAQ",
    visit: "Visit",
    bookButton: "Book",
  },

  // ---------------------------------------------------------------------------
  //  TOP OF THE PAGE (the big headline area)
  // ---------------------------------------------------------------------------
  hero: {
    smallLine: "Harbourfront · Toronto",     // small line above the headline
    instagramLabel: "Instagram",             // link after the small line (leave "" to show your @handle instead)
    headlineLine1: "Sharp",                  // big solid word(s)
    headlineLine2: "by design.",             // big outlined word(s)
    tagline: "Precision cuts. Real stories.",
    intro: "Independent barber on Toronto's Harbourfront.",
    bookButton: "Book an appointment",
    watchButton: "Watch the channel →",
    // Words in the scrolling strip. Add or remove words, each in "quotes" with a comma after.
    scrollingWords: ["Fades", "Scissor work", "Beard sculpts", "Vlogs"],
  },

  // ---------------------------------------------------------------------------
  //  WATCH - the YouTube section
  // ---------------------------------------------------------------------------
  watch: {
    show: true,              // true = show this section, false = hide it for now (and its menu link)
    heading: "Watch",

    // VIDEOS COME FROM YOUTUBE AUTOMATICALLY - nothing to update when you upload.
    //   The Cuts tab = your newest uploads (anything not in the vlogs playlist)
    //   Vlogs tab    = the videos in your vlogs playlist
    // To move a video to the Vlogs tab, add it to that playlist on YouTube.
    // The site checks YouTube for new videos about once an hour.
    youtube: {
      channelId: "UCn2aTQ6txMpJyat5BV4pp0g",   // your channel's ID - never changes, leave as is
      vlogsPlaylist: "https://www.youtube.com/playlist?list=PLSeic0APrMr1H5-S05zoFozPlQcbBrEr9",   // "VLOGS!"
      videosPerTab: 6,         // how many videos each tab shows (1 to 15)
      includeShorts: false,    // true = also show YouTube Shorts
    },

    // HIGHLIGHTED VIDEO - shown big at the top of the section.
    //   Leave link as "" and it's always your newest upload.
    //   Or paste a YouTube link to pin a specific video there.
    featured: {
      label: "Latest",         // small tag on the video, e.g. "New", "Latest" or "Featured"
      link: "",
      title: "",               // optional - leave "" to use the video's YouTube title
    },

    cutsTab: "The Cuts",
    vlogsTab: "Vlogs",
    subscribeButton: "Subscribe on YouTube",
  },

  // BACKUP VIDEOS - only shown if the site can't reach YouTube.
  //   link     - paste the YouTube link (any format: youtu.be/..., youtube.com/watch?v=..., Shorts)
  //   title    - the name shown under the video
  //   category - "cut" for The Cuts tab, or "vlog" for the Vlogs tab
  videos: [
    { link: "https://www.youtube.com/watch?v=cEd6e59R1dM", title: "Full Haircut Transformation | Relaxing Lo-Fi Music", category: "cut" },
    { link: "https://www.youtube.com/watch?v=axUXIbk4WDw", title: "Barcelona Food Spots You NEED to Try | Best Eats & Drinks in the City", category: "vlog" },
  ],

  // ---------------------------------------------------------------------------
  //  ABOUT - who you are, with a photo of you
  // ---------------------------------------------------------------------------
  about: {
    show: true,              // true = show this section, false = hide it for now (and its menu link)
    heading: "Meet Natasha",
    // Your story, about 80-150 words. Each paragraph goes in its own "quotes", with a comma after.
    // Using your full name (Natasha Lim) helps Google connect the site to your YouTube channel.
    paragraphs: [
      "Placeholder - Natasha's story goes here.",   // PLACEHOLDER
    ],
    // A photo of you: put it in public/images, then write "/images/" + the file name.
    // alt describes the photo for people who can't see it. Set src to "" for no photo.
    // TEMP: cropped from a phone screenshot (low resolution) - replace with the original photo file.
    photo: { src: "/images/natasha.jpg", alt: "Natasha leaning on a barber chair in her studio, a black-and-white angel painting behind her" },
    bookButton: "Book with Natasha",
  },

  // ---------------------------------------------------------------------------
  //  SERVICES & PRICES
  // ---------------------------------------------------------------------------
  services: {
    show: true,              // true = show this section, false = hide it for now (and its menu link)
    heading: "Services",
    // Copied from Vagaro (November 2026). Keep names and prices the same as on Vagaro,
    // so people find the same service when they click Book.
    list: [
      { name: "Basic Haircut (#1 - #6 clipper)", price: "$55", desc: "Classic clipper cut, #1 or longer on the sides, with the top styled to suit you. Includes a wash and blow-dry." },
      { name: "Fade (0 or 0.5 on the sides)", price: "$62", desc: "A clean, close fade starting at zero, blended seamlessly into longer hair." },
      { name: "Medium/Long Hair (mostly scissors)", price: "$61", desc: "A precision scissor cut, with clippers only for detailing." },
      { name: "Buzz Cut", price: "$40", desc: "Clippers only. Any length on the sides, #6 or shorter on top." },
      { name: "Haircut and Beard Trim", price: "$63", desc: "Add a clipper beard trim to your haircut. A straight-blade line-up is an add-on." },
      { name: "Beard Trim", price: "$16", desc: "A quick beard tidy-up with clippers." },
      { name: "Facial Grooming", price: "$30", desc: "Full beard trim with a straight-blade line-up and hot towel." },
    ],
    priceNote: "Prices are before tax.",   // small line under the prices. "" hides it.
    // Optional boxes under the list, for packages or deals. Leave empty for none.
    // Example: { name: "The Full Service", price: "$80", desc: "Cut, beard and hot towel." },
    combos: [
    ],
  },

  // ---------------------------------------------------------------------------
  //  THE WORK - photo gallery
  //  1. Put the photo in the folder  public/images
  //  2. Add a line below: src is "/images/" + the file name,
  //     alt describes the photo for people who can't see it (e.g. "Skin fade with a hard part").
  // ---------------------------------------------------------------------------
  work: {
    show: true,              // true = show this section, false = hide it for now (and its menu link)
    heading: "The work",
    photos: [
      { src: "/images/cut-1.jpg", alt: "PLACEHOLDER - describe the cut (e.g. Skin fade with a hard part)" },   // PLACEHOLDER
    ],
  },

  // ---------------------------------------------------------------------------
  //  VISIT - address, phone and opening hours
  // ---------------------------------------------------------------------------
  visit: {
    show: true,              // true = show this section, false = hide it for now (and its menu link)
    heading: "Visit",
    // Days like "Tuesday", "Tue - Fri" or "Sat"; times like "10am - 7pm", "12:30pm - 6pm" or "Closed".
    // Copied from Vagaro (November 2026). Keep these the same as your Vagaro business hours.
    hours: [
      { days: "Monday", time: "12:30pm - 6pm" },
      { days: "Tuesday", time: "Closed" },
      { days: "Wednesday", time: "10:45am - 5pm" },
      { days: "Thursday", time: "9:30am - 4pm" },
      { days: "Friday", time: "10am - 5:30pm" },
      { days: "Saturday", time: "Closed" },
      { days: "Sunday", time: "10am - 1pm" },
    ],
    bookButton: "Book an appointment",
    directionsButton: "Get directions",
  },

  // ---------------------------------------------------------------------------
  //  QUESTIONS (FAQ)
  //  Questions people ask before booking. Plain, specific answers work best -
  //  Google and AI search quote these. The section only appears once there is a question.
  //  Ideas: Do you take walk-ins? / How do I book? / Do you cut curly or textured hair?
  //         How long does a skin fade take? / Where do I park, or which streetcar stop?
  //         How do I find you inside Duende Beauty Lounge?
  // ---------------------------------------------------------------------------
  faq: {
    show: true,              // true = show this section (when it has questions), false = hide it for now
    heading: "FAQ",
    // TEMPLATE: replace each PLACEHOLDER answer with your own words (1-3 sentences).
    // Delete any question you don't want, or add your own by copying a line.
    // The site won't go live while any answer still says PLACEHOLDER.
    questions: [
      { q: "Do you take walk-ins?", a: "PLACEHOLDER - Natasha to answer in her own words." },
      { q: "How do I book an appointment?", a: "PLACEHOLDER - Natasha to answer in her own words." },
      { q: "What's your cancellation policy?", a: "PLACEHOLDER - Natasha to answer in her own words." },
      { q: "Do you cut curly or textured hair?", a: "PLACEHOLDER - Natasha to answer in her own words." },
      { q: "How long does an appointment take?", a: "PLACEHOLDER - Natasha to answer in her own words." },
      { q: "Where can I park, and what's the closest TTC stop?", a: "PLACEHOLDER - Natasha to answer in her own words." },
      { q: "How do I find you inside Duende Beauty Lounge?", a: "PLACEHOLDER - Natasha to answer in her own words." },
    ],
  },

  // ---------------------------------------------------------------------------
  //  PRIVACY PAGE - its own page, linked at the bottom of the site.
  //  Approved by Natasha (Dec 2026). If the site ever adds a contact form,
  //  newsletter or visitor stats, this page must be updated to say so.
  // ---------------------------------------------------------------------------
  privacy: {
    footerLink: "Privacy",
    heading: "Privacy",
    lastUpdated: "November 2026",    // change this whenever you change the text below
    // Each part has a title and text. "link" is optional: { text: "...", url: "https://..." }
    sections: [
      { title: "", text: "This website doesn't use cookies, doesn't track you, and doesn't ask for any personal information." },
      { title: "Booking", text: "When you book, you're taken to Vagaro, which handles your appointment details under its own privacy policy.",
        link: { text: "Vagaro's privacy policy", url: "https://www.vagaro.com/privacy" } },
      { title: "Videos and links", text: "Videos open on YouTube, and the Instagram and directions links open those services. Each works under its own privacy policy." },
      { title: "Hosting", text: "Like every website, our hosting provider keeps basic technical logs, such as IP addresses, for security. They're kept for a limited time." },
      { title: "Photos", text: "Clients shown in photos on this site have agreed to appear." },
    ],
    backLink: "Back to the site",
  },

} as const;
