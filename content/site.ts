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
  phone: "+1 647-227-9610",   // used by Google; not shown as a call link (you don't take calls)
  whatsapp: "+1 647-227-9610",   // number for the "Message on WhatsApp" link in Visit
  whatsappLabel: "Message on WhatsApp",
  contactNote: "Text only, WhatsApp preferred. No phone calls, please.",   // shown under your number in Visit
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
  //  ANNOUNCEMENT - a small pill above the headline, e.g. "Closed Dec 25-26".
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

  // BACKUP VIDEOS - only shown if the site can't reach YouTube. The first one is shown big at the top,
  //   so keep your newest video first. Worth refreshing now and then with your latest uploads.
  //   link     - paste the YouTube link (any format: youtu.be/..., youtube.com/watch?v=..., Shorts)
  //   title    - the name shown under the video
  //   category - "cut" for The Cuts tab, or "vlog" for the Vlogs tab
  videos: [
    { link: "https://www.youtube.com/watch?v=tv5yZwtN42w", title: "My Client Was in a Rush… | 30-Minute Haircut Challenge", category: "cut" },
    { link: "https://www.youtube.com/watch?v=OEgj32QK5Ho", title: "Lofi Barbering for Beginners | Asian Hair 0.5 Fade", category: "cut" },
    { link: "https://www.youtube.com/watch?v=07I_hs_JM5c", title: "Downtown Barber Session | Relaxing Haircut & Clipper Sounds", category: "cut" },
    { link: "https://www.youtube.com/watch?v=cEd6e59R1dM", title: "Full Haircut Transformation | Relaxing Lo-Fi Music", category: "cut" },
    { link: "https://www.youtube.com/watch?v=QRG9cSZRwlk", title: "Full Haircut Transformation | Complete Barber Appointment ASMR", category: "cut" },
    { link: "https://www.youtube.com/watch?v=7055c8e1CAw", title: "Full Barber Shop ASMR | Relaxing Haircut & Clipper Sounds", category: "cut" },
    { link: "https://www.youtube.com/watch?v=YwgdeHjRmgw", title: "Relaxing Barber ASMR Haircut | Clippers, Scissors & Trimmers", category: "cut" },
    { link: "https://www.youtube.com/watch?v=axUXIbk4WDw", title: "Barcelona Food Spots You NEED to Try | Best Eats & Drinks in the City", category: "vlog" },
    { link: "https://www.youtube.com/watch?v=-Giq_aNNuP0", title: "Lisbon in 3 Days: Best Eats, Views & Hidden Gems in Portugal’s Capital!", category: "vlog" },
    { link: "https://www.youtube.com/watch?v=uLd-EqV3wXQ", title: "Frankfurt Layover: Here’s What We Did in Just 10 Hours!", category: "vlog" },
  ],

  // ---------------------------------------------------------------------------
  //  ABOUT - who you are, with photos of you
  // ---------------------------------------------------------------------------
  about: {
    show: true,              // true = show this section, false = hide it for now (and its menu link)
    heading: "Meet Natasha",
    // Your story, in your words. Each paragraph goes in its own "quotes", with a comma after.
    paragraphs: [
      "I became interested in doing hair at the early age of 15 because I couldn’t find a proper stylist to do my hair and it just so happens that my high school in Calgary had a cosmetology program. I quickly fell in love with the work and continued to study it all throughout high school and by grade 12, my cosmetology teacher found me a salon where I could apprentice. I went to hair school immediately after graduating high school and became a licensed professional by 2012 after finishing my apprenticeship. 5 years later, I lost my passion for women’s long hair while gaining appreciation for short hair and also the male clientele in general.",
      "In 2013 I made the move to Toronto and found the perfect barbershop to re-train and ultimately specialize in short hair design. Because of my previous knowledge of long hair, my former colleagues always took notice of my scissor work which is usually uncommon for the average barber. I’m known for incorporating my hairstylist knowledge on top of my clipper work therefore I’m able to achieve all hairstyles and not just a fade.",
      "A visit with me is very different from going to your average barbershop. I take a lot of pride and care into my work and you’ll notice that I’ll care about your hair as much as you do. My regulars have described my visits as a therapy session due to my chattiness (I’ll shut up when requested) and the open and honest environment that I provide in my chair. I want everyone to feel welcome to express themselves however they want and I’m not one to get offended so my regulars and I always have a fun, open and honest conversation all while making you look and feel good!",
      "I started my YouTube channel to be able to expand my work to a wider audience. One day, a YouTuber came for an appointment and recorded our session and got a lot of views! I was encouraged to start posting because many people commented asking if I had my own channel, so I thought why not? It’s a no brainer for me since I already had a channel to begin with that was private. I was already editing my travel videos for my friends and family so why not make it public!",
    ],
    // Photos of you, shown as a slideshow (see autoAdvanceSeconds below).
    // The first photo is the one most people see, so put your favourite first. One photo = no slideshow.
    // Put each photo in public/images, then write "/images/" + the file name.
    // alt describes the photo for people who can't see it. Leave the list empty [ ] for no photo.
    // How many seconds each photo shows before the next one slides in. 0 = only move when visitors tap a dot or swipe.
    // It always has a pause button, and stops as soon as someone taps a dot or swipes.
    autoAdvanceSeconds: 3,
    photos: [
      { src: "/images/natasha-1.jpg", alt: "Natasha leaning on a black tufted barber chair, holding scissors and a comb" },
      { src: "/images/natasha-2.jpg", alt: "Natasha in the mirror at her station, a barber chair and a black-and-white angel painting behind her" },
      { src: "/images/natasha-3.jpg", alt: "Natasha sitting in a vintage barber chair with her clippers" },
      { src: "/images/natasha-4.jpg", alt: "Natasha holding out a glass of combs, clippers and scissors" },
      { src: "/images/natasha-5.jpg", alt: "Natasha outside Duende Beauty Lounge at 498 Queens Quay West, beside her Tash's Barber Shop sign" },
    ],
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
  //     alt describes the photo for people who can't see it (e.g. "Skin fade with a hard part"),
  //     cut is the label that shows on the photo.
  //     Use the same names as your services, so people know what to book. Leave cut as "" for no label.
  //  BEFORE & AFTER: add before (the "before" photo's file) and beforeAlt (its description) to a line,
  //     and it shows as one picture: before on the left, after (src) on the right, each with a small tag.
  // ---------------------------------------------------------------------------
  work: {
    show: true,              // true = show this section, false = hide it for now (and its menu link)
    heading: "The work",
    beforeLabel: "Before",   // the small tags on before & after photos
    afterLabel: "After",
    photos: [
      { src: "/images/cut-short-scissor.jpg", alt: "Short scissor cut, tapered at the neck, side view", cut: "Basic Haircut",
        before: "/images/cut-short-scissor-before.jpg", beforeAlt: "The same client with longer, grown-out hair, side view" },
      { src: "/images/cut-skin-fade.jpg", alt: "Zero fade with a textured quiff, side view", cut: "Fade" },
      { src: "/images/cut-scissor-over-fade.jpg", alt: "Natasha cutting the top with scissors over a fresh zero fade", cut: "Fade" },
      { src: "/images/cut-zero-fade-beard.jpg", alt: "Zero fade with a full, shaped beard, side view", cut: "Fade" },
      { src: "/images/cut-textured-taper.jpg", alt: "Textured crop with a low taper, side view", cut: "Basic Haircut" },
      { src: "/images/cut-medium-wavy.jpg", alt: "Medium-length wavy scissor cut, side view", cut: "Medium/Long Hair" },
      { src: "/images/cut-taper-beard-trim.jpg", alt: "Taper with a beard trim, side view", cut: "Haircut and Beard Trim" },
      { src: "/images/cut-scissor-work.jpg", alt: "Close-up of scissor-over-comb work on the top", cut: "Medium/Long Hair" },
      { src: "/images/cut-buzz-beard.jpg", alt: "Buzz cut with a trimmed beard, side view", cut: "Buzz Cut" },
      { src: "/images/cut-blow-dry.jpg", alt: "Blow-drying and styling the top after a zero fade", cut: "Fade" },
      { src: "/images/cut-skin-fade-finished.jpg", alt: "Finished zero fade and quiff, front view", cut: "Fade" },
    ],
  },

  // ---------------------------------------------------------------------------
  //  VISIT - address, phone and opening hours
  // ---------------------------------------------------------------------------
  visit: {
    show: true,              // true = show this section, false = hide it for now (and its menu link)
    heading: "Visit",
    // Days like "Tuesday", "Tue - Fri" or "Sat"; times like "10am - 7pm", "12:30pm - 6pm" or "Closed".
    // From Natasha (December 2026). Days with no set hours can say e.g. "Upon request" or "By appointment".
    hours: [
      { days: "Monday", time: "11am - 6pm" },
      { days: "Tuesday", time: "Closed" },
      { days: "Wednesday", time: "11am - 6pm" },
      { days: "Thursday", time: "10am - 5pm" },
      { days: "Friday", time: "10am - 5pm" },
      { days: "Saturday", time: "Closed" },
      { days: "Sunday", time: "Upon request (limited availability)" },
    ],
    bookButton: "Book an appointment",
    directionsButton: "Get directions",

    // TIME OFF - vacations and days away. Dates as "YYYY-MM-DD" (e.g. "2026-12-24").
    //   - Shown under your opening hours, and they disappear on their own once they've passed.
    //   - From a month before until you're back, it's also announced above the headline.
    //   - Google is told you're closed on those dates.
    // For a single day, use the same date for "from" and "to". "note" is optional (e.g. "Holidays").
    timeOffHeading: "Time off",
    timeOff: [
      // EXAMPLE so Natasha can preview it - replace with her real dates or delete before launch.
      { from: "2027-01-01", to: "2027-01-31", note: "Vacation" },
    ],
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
    // Natasha's answers (Dec 2026). Each answer is either one "quoted" paragraph, or a list of
    // paragraphs in [square brackets] like the longer ones below. Delete or add questions freely.
    questions: [
      { q: "Do you take walk-ins?",
        a: "I suggest making an appointment, since there are usually no spots available on the same day. You can always check the booking system to see if there happen to be any last-minute cancellations, without having to physically walk in." },
      { q: "How do I book an appointment?",
        a: "Simply click “Book an appointment” on this website, on Google, or on my Instagram page @tash_barbershop." },
      { q: "Do I need to pay a deposit?",
        a: "For your FIRST VISIT only, a 90% deposit is charged the moment you book. The remaining 10% is charged in person." },
      { q: "What's your cancellation policy?",
        a: [
          "I do not tolerate tardiness or late cancellations. You can cancel online up to 24 hours before your appointment via the confirmation link sent to you. Not confirming DOES NOT cancel the appointment.",
          "Please confirm your appointment as soon as you receive the email.",
          "If you don’t cancel at least 24 hours before your appointment, you will still be charged the entire cost of the appointment.",
          "Please be considerate of my time. I operate on my own, so a late cancellation is a complete loss of income for me, and someone else could have taken that spot. That’s why a cancellation fee is necessary.",
        ] },
      { q: "What if I'm running late?",
        a: "I DO NOT tolerate tardiness. Please arrive 5 minutes before the start of your appointment, as I’m generally booked back to back with no time to spare." },
      { q: "Do you cut curly or textured hair?",
        a: "Although curly or textured hair is not my specialty, I’m more than able to accommodate all types of hair." },
      { q: "How long does an appointment take?",
        a: [
          "A cut without a fade typically takes me 45 minutes, and 60 minutes for most other haircuts, such as a fade, long hair or transformation haircuts.",
          "Beard trims take 15 to 30 minutes, depending on whether you want just a quick trim or want to add a line-up.",
        ] },
      { q: "Where can I park, and what's the closest streetcar stop?",
        a: [
          "Closest streetcar stop: Fleet St at Bathurst, a 3-minute walk heading west on Queens Quay.",
          "It’s quite difficult to find parking here, so consider other forms of transportation. The closest parking lots are on Queens Quay at Bathurst, west of the barbershop, or behind Shoppers Drug Mart on Queens Quay, east of the barbershop. Pricing is similar for both.",
          "Alternatively, Loblaws is a short 5-minute walk from the barbershop, and parking is free for 1.5 hours with a purchase of $20+.",
        ] },
      { q: "How do I find you inside Duende Beauty Lounge?",
        a: "Head straight to the first door on the left, with a barber pole painting on the door. Let me know you’ve arrived right away by texting me on WhatsApp, or check in directly on the Vagaro app." },
      { q: "Can I call you?",
        a: "I DO NOT answer phone calls, so please send any inquiries through WhatsApp." },
      { q: "What if nothing is available?",
        a: "My booking system is always up to date. If there’s nothing available, add yourself to the online waitlist." },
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
