/* =====================================================================
   🎂  BIRTHDAY SURPRISE — config.js
   ---------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT TO CUSTOMISE THE GIFT.
   Change the text, names, photos, music, timeline etc. below, save the
   file, then refresh the page. That's it. No coding knowledge needed.

   💡 TIP: values you change in the on-screen "Customize" panel are saved
   in the browser and will override what's written here. Use the panel's
   "Reset to Default" button to go back to the values in this file.
   ===================================================================== */

window.GIFT_CONFIG = {
  /* ---------- LOOK & FEEL ---------- */
  theme: "pink",          // pink | blue | gold | purple | white
  fontStyle: "classic",   // classic | modern | script
  accent: "",             // e.g. "#e8628a" — leave "" to use the theme colour
  animSpeed: 1,           // 0.5 (slow) … 2 (fast)

  /* ---------- WHO IS IT FOR ---------- */
  recipientName: "Beautifull", // the birthday person's name
  senderName: "Someone Who Believes in You",     // your name (signs the letter & footer)
  birthdayDate: "2007-11-13",       // "YYYY-MM-DD" — powers the live countdown / "world got luckiest since"

  /* ---------- HERO (top of the page) ---------- */
  heroEyebrow: "A little surprise, just for you",
  heroTitle: "Happy Birthday",
  subtitle: "Today the world is a little brighter — because it's the day you came into it.",

  /* ---------- THE LETTER ---------- */
  letterGreeting: "My dearest,",
  letterBody:
    "Happy Birthday! 🎉.\n\nI don't think words can fully express how grateful I am to have you in my life, but today is a good day to try.\n\nYou have this incredible way of making people feel comfortable, supported, and understood. Your kindness, your strength, and the way you care for others are some of the many reasons you're so special.\n\nI truly admire how hardworking and determined you are. Even when things don't go as planned, you never stop trying. I hope you always remember how capable you are, because sometimes I think you underestimate yourself more than you should.\n\nAs you step into another year, I wish you endless happiness, good health, unforgettable memories, and every success you've been working so hard for. I hope you never lose your beautiful smile or the kind heart that makes you who you are.\n\nThank you for being such an amazing person. Life feels a little brighter because you're in it.\n\nHappy Birthday once again. May this year be filled with moments that make you smile, dreams that come true, and people who remind you how loved and appreciated you are.With all my best wishes,❤️\n\nHappy Birthday.",

  /* ---------- MUSIC ---------- */
  trackTitle: "Birthday Melody",
  audioSrc: "audio/birthday.mp3",           // e.g. "music/song.mp3" — put the file in a /music folder next to this one

  /* ---------- PHOTOS (Memory Gallery) ----------
     Drop your images into the "images" folder and list them here.
     Keep the same file names (photo1.jpg …) or add your own. */
  photos: [
    "images/photo1.jpeg", "images/photo2.jpeg", "images/photo3.jpeg",
    "images/photo4.jpeg", "images/photo5.jpeg", "images/photo6.jpeg"
  ],

  /* ---------- PORTRAIT (hero image) ---------- */
  portrait: "images/portrait.jpg",

  /* ---------- TIMELINE (your story) ---------- */
  timeline: [
  {
    icon: "🌷",  date: "First Meeting",  title: "A Beautiful Beginning",  text: "Who knew that one moment could lead to countless unforgettable memories?"
  },
  {
    icon: "📸",  date: "Every Memory",  title: "Pieces of Happiness",  text: "From the smallest smiles to the biggest adventures, every moment with you became unforgettable."
  },
  {
    icon: "🤍",  date: "Always There",  title: "More Than a Friend",  text: "You've been a source of comfort, laughter, and strength in ways words can never fully describe."
  },
  {
    icon: "🎉",  date: "Today",  title: "Your Special Day",  text: "May today remind you how deeply you're loved and how grateful this world is to have you in it."
  }
  ],

  /* ---------- REASONS YOU'RE SPECIAL ---------- */
  reasons: [
    { icon: "💖", title: "Your Heart",   text: "Endlessly kind, warm and generous to everyone you meet." },
    { icon: "😄", title: "Your Smile",   text: "It lights up every room and every one of my days." },
    { icon: "🌟", title: "Your Spirit",  text: "Brave, bright and unstoppable — always chasing dreams." },
    { icon: "🤝", title: "Your Loyalty", text: "Always there, no matter the distance or the hour." }
  ],

  /* ---------- MEMORY WALL (little notes) ---------- */
  wall: [
    { text: "You make ordinary days feel like celebrations.", by: "— Always" },
    { text: "Your kindness is contagious.",                    by: "— A friend" },
    { text: "The best memories all have you in them.",         by: "— Me" },
    { text: "Cheers to another trip around the sun!",          by: "— The crew" },
    { text: "Never change, you're perfect as you are.",        by: "— Family" }
  ],

  /* ---------- QUOTES ---------- */
  quotes: [
    { text: "We turn not older with years, but newer every day.", by: "Emily Dickinson" },
    { text: "The more you praise and celebrate your life, the more there is in life to celebrate.", by: "Oprah Winfrey" },
    { text: "Every year on your birthday, you get a chance to start new.", by: "Sammy Hagar" }
  ],

  /* ---------- HIDE SECTIONS ----------
     Set any to true to hide it, e.g. { wall: true } */
  hidden: {}
};
