# How to update the website

Everything you can see on the site, like words, prices, hours, videos and photos, lives in **one file**:

**`content/site.ts`**

You never need to touch any other file. The file is laid out in the same order as the page, top to bottom, and every part has a note explaining it.

---

## The three rules

1. **Change only what's between the "double quotes".** Keep the quotes themselves.
2. **Keep the comma at the end of each line.**
3. **Need quote marks inside your text?** Use 'single' quotes or “curly” quotes, never a plain `"`.

```
tagline: "Precision cuts. Real stories.",
          ↑ change this part           ↑ keep the quote and comma
```

Lines starting with `//` are notes. The website ignores them, so you can leave them alone.

---

## Seeing your changes

With the preview running, **save the file** and the page refreshes by itself within a second or two.

---

## Common changes

### Change any text
Find it in the file and edit the words between the quotes. For example, to change the button on the top of the page:

```
bookButton: "Book a chair",
```

### Videos update themselves
You don't need to add videos here. The site pulls them straight from YouTube and checks for new uploads about once an hour.

- **The Cuts** tab shows your newest uploads.
- **Vlogs** tab shows the videos in your **VLOGS!** playlist on YouTube.
- **To move a video to the Vlogs tab:** on YouTube, add it to the VLOGS! playlist. That's all.
- **How many show per tab:** change `videosPerTab: 6` (any number from 1 to 15).
- **YouTube Shorts** are left out. To include them, change `includeShorts: false` to `true`.

### Choose the highlighted video (big one at the top of "Watch")
By default it's always your **newest upload**. To pin a specific video there instead, find `featured:` in the **WATCH** part and paste its link:

```
featured: {
  label: "Featured",
  link: "https://youtu.be/abc123XYZ",
  title: "",
},
```

- **label** is the little tag on the video, like "Latest", "New" or "Featured".
- To get the link: on YouTube, click **Share**, then **Copy**. Any YouTube link works.
- **title** is optional. Leave it `""` to use the video's YouTube title, or type your own.
- To go back to "always the newest upload": set the link back to `""`.

### Backup videos
The `videos:` list under WATCH is only used if the site can't get your videos from YouTube. That does happen: YouTube's video feed was down for weeks in December 2026. Keep about 7 cuts and your vlogs there, newest first. The first one is shown big at the top. You don't have to update it every time you upload, but refresh it every month or two so it doesn't look out of date if YouTube's feed goes down again.

### Update the "Meet Natasha" section
In the **ABOUT** part. Each paragraph goes in its own quotes, with a comma after:

```
paragraphs: [
  "I'm Natasha Lim, and I've been cutting hair for ten years...",
  "These days you'll find me at Duende Beauty Lounge on Queens Quay...",
],
autoAdvanceSeconds: 3,
photos: [
  { src: "/images/natasha-1.jpg", alt: "Natasha at her barber chair" },
  { src: "/images/natasha-2.jpg", alt: "Natasha outside Duende Beauty Lounge" },
],
```

- The photos show as a slideshow. It slides to the next photo every few seconds. Visitors can also tap the dots under it, or swipe on a phone.
- **autoAdvanceSeconds** sets how many seconds each photo shows (from 2 to 30). Set it to `0` and it only moves when visitors tap a dot or swipe. It always has a pause button, and it stops as soon as someone taps a dot or swipes.
- **The first photo is the one most people see**, so put your favourite first. To change the order, move the lines up or down.
- For each photo, put it in **`public/images`** and write `"/images/"` plus the file name. **alt** is a short description of it.
- One photo? It just shows that photo. No photos? Leave the list empty, `photos: [ ],`, and the text uses the full width.

### Change opening hours
In the **VISIT** part:

```
hours: [
  { days: "Tue - Fri", time: "10:00 - 19:00" },
  { days: "Sat", time: "9am - 5pm" },
  { days: "Sun - Mon", time: "Closed" },
],
```

Write days like `"Tue - Fri"`, `"Sat"` or `"Mon, Wed"`. Write times like `"10:00 - 19:00"`, `"10am - 7pm"` or `"Closed"`. Google reads these, so stick to those formats.

### Add time off (vacations, days away)
In the **VISIT** part, under `timeOff`, add a line for each break. Dates are written year-month-day:

```
timeOff: [
  { from: "2026-12-24", to: "2027-01-02", note: "Holidays" },
  { from: "2027-02-14", to: "2027-02-14" },
],
```

- For a single day, use the same date for `from` and `to`. The `note` is optional.
- It shows under your opening hours and **disappears on its own** once the dates have passed.
- From a month before until you're back, a small announcement also appears above the headline at the top of the page (for example "Away Dec 24 – Jan 2 · Holidays").
- Google is told you're closed on those dates.

### Change prices or services
In the **SERVICES & PRICES** part, edit `name`, `price` and `desc` (the short description). To hide the whole section, change `show: true` to `show: false`.

### Add a photo
1. Put the photo in the folder **`public/images`**. Use a simple file name, like `skin-fade-1.jpg`, with no spaces.
2. In the **THE WORK** part, add a line:

```
photos: [
  { src: "/images/skin-fade-1.jpg", alt: "Skin fade with a hard part, side view", cut: "Fade" },
],
```

**alt** is a short description of the photo. It's read out to people who can't see it, and Google uses it too, so it's required.

**cut** is the small label on the photo, like `"Fade"`. Use the same names as your services so people know what to book. Leave it as `""` for no label.

**Before & after:** to show two photos as one picture (before on the left, after on the right), add `before` and `beforeAlt` to the line:

```
{ src: "/images/cut-after.jpg", alt: "Short scissor cut", cut: "Basic Haircut",
  before: "/images/cut-before.jpg", beforeAlt: "Longer, grown-out hair" },
```

The "Before" and "After" tags are added for you. You can change their wording in `beforeLabel` and `afterLabel`.

### Add a question (FAQ)
In the **QUESTIONS** part:

```
questions: [
  { q: "Do you take walk-ins?", a: "Bookings come first, but walk-ins are welcome when there's a gap." },
],
```

The FAQ section appears as soon as there's at least one question.

For a longer answer, write several paragraphs inside square brackets, each in its own quotes with a comma after:

```
{ q: "How long does an appointment take?",
  a: [
    "A cut without a fade typically takes me 45 minutes...",
    "Beard trims take 15 to 30 minutes...",
  ] },
```

**Placeholders can't go live by accident:** when the site is switched live, any text that still says "placeholder" (an FAQ answer, the About story, a photo description) stops the update, with a message listing what to replace.

### Hide a section for a while
Watch, About, Services, The work, Visit and FAQ each start with a `show` line. Change `true` to `false` to hide that section. Its link in the menu disappears too:

```
work: {
  show: false,
```

Change it back to `true` to bring it back. Everything you wrote in that section is kept while it's hidden.

Write `true` or `false` **without quotes**. The top of the page (the big headline) can't be hidden.

### Change the privacy page
In the **PRIVACY PAGE** part at the bottom of the file. Each part has a `title` and `text`. When you change it, update `lastUpdated` to the current month.

If the site ever adds a contact form, a newsletter, or visitor statistics, the privacy page has to be updated to say so. Ask your developer.

### Show a notice at the top (holidays, closures)
```
notice: "Closed Dec 25 - 26. Happy holidays!",
```
Set it back to `""` to remove it.

---

## If something goes wrong

The page shows a message instead of the site. **Nothing is lost.** Fix the file, save, and the site comes back.

**A message starting "Please fix these things in content/site.ts"**
It lists each problem in plain words, like *"Video 2: it needs a title."* Fix each one and save.

**A message saying "Syntax Error"**
A quote or comma is missing. The message shows a **line number**. Look at that line and **the line just above it** for:
- a missing `"` at the start or end of some text
- a missing `,` at the end of a line
- a plain `"` inside your text (swap it for `'`)

**Still stuck?** Undo your last change (Cmd+Z on a Mac, Ctrl+Z on Windows), save, and try again.
