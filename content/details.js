/*
  EDIT THE WHOLE SITE FROM THIS FILE.
  - Text starting with "[TBD" shows on the page as a highlighted placeholder.
    Replace the whole string (brackets included) with the real value.
  - To hide an optional line, set it to an empty string: ""
*/
window.SITE_DETAILS = {
  pageTitle: "Twin Engagement · 14 February 2027",

  // Line above the hero. Set to "" to remove it.
  invocation: "Shree Ganeshaye Namah",

  nav: { story: "Story", family: "Family", event: "Event", rsvp: "RSVP" },

  music: {
    title: "[TBD: track title]",
    file: "assets/audio/song.mp3"   // [TBD] add your track with this name
  },

  hero: {
    announcement: "With joy in our hearts, we announce the engagement of our twin daughters",
    dateLine: "Sunday, 14 February 2027 · Kottayam",
    scrollHint: "Scroll to explore",
    // Traditional shloka under the Ganesh Ji picture ("\n" starts a new line)
    shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    photo: {
      src: "assets/images/ganesh-ji.jpg",
      alt: "Shri Ganesh",
      label: "Ganesh Ji"
    }
  },

  couples: {
    one: {   // advocate side
      bride: "Anukrity",
      brideFull: "Anukrity Bang",
      groom: "Deepak",
      groomFull: "Deepak Baheti",
      profession: "Advocate · Businessman",
      // Draft wording: replace with their real story.
      story: "An advocate and a businessman, Anukriti and Deepak are beginning a new chapter side by side. We invite you to bless them as they exchange rings and take their first step towards a life together.",
      photo: {
        src: "assets/images/couple-1-anukriti-deepak.jpg",
        alt: "Anukriti Bang and Deepak Baheti",
        label: "Anukriti & Deepak"
      }
    },
    two: {   // software engineer side
      bride: "Akruty",
      brideFull: "Akruty Bang",
      groom: "Amal",
      groomFull: "Amal Shaji",
      profession: "Software Engineers",
      // Draft wording: replace with their real story.
      story: "Two software engineers, Akruty and Amal are ready for their most exciting project yet: a life built together. We invite you to bless them as they exchange rings and take their first step.",
      photo: {
        src: "assets/images/couple-2-akruty-amal.jpg",
        alt: "Akruty Bang and Amal Shaji",
        label: "Akruty & Amal"
      }
    }
  },

  stories: { heading: "Our Stories • Side by Side" },

  family: {
    heading: "With the Blessings of Our Elders",
    intro: "Surrounded by the love of three families",
    brides: {
      title: "The Brides' Family",
      grandLabel: "Paternal Grandparents",
      grandparents: "Late Shri Ganga Ram (G.R.) Bang & Smt. Tara Devi Bang",
      parentsLabel: "Parents of the Brides",
      parents: "Shri Ashok Kumar Bang & Smt. Seema Bang",
      address: "Shree Balaji Niwas, [TBD: locality], Kottayam"
    },
    groomOne: {
      title: "Deepak's Family",
      parentsLabel: "Groom's Parents",
      parents: "Shri Ramesh Baheti & Smt. Raksha Baheti",
      address: "Hyderabad",
      grandLabel: "Paternal Grandparents",
      grandparents: "Late Shri Batmalji Baheti & Smt. Godavari Baheti"
    },
    groomTwo: {
      title: "Amal's Family",
      parentsLabel: "Groom's Parents",
      parents: "Shri Shaji Alex & Smt. Renny Shaji",
      address: "Mannoodu, Changanassery",
      grandLabel: "Paternal Grandparents",
      grandparents: "Late Shri P.A. Alexander & Smt. Mary Kutty Alexander"
    }
  },

  event: {
    heading: "The Celebration Details",
    occasion: "Engagement ceremony (ring exchange) of our twin daughters",
    dateLabel: "Date",
    day: "Sunday",
    date: "14 February 2027",
    timeLabel: "Time",
    time: "11:00 AM",
    timeNote: "Onwards",
    // Order of the programme (three lines)
    timeline: [
      "Couple entries",
      "Dance performances & traditional rituals",
      "Ring exchange (engagement)"
    ],
    venueLabel: "Venue",
    venue: "Chaitanya Auditorium",
    venueAddress: "Thellakom, Kottayam, Kerala",
    mapButton: "View Map & Directions",
    // Paste the Google Maps link. While TBD, the button searches Maps for the venue.
    mapLink: "https://maps.app.goo.gl/NLYC53rdQCGfXrEe6"
  },

  rsvp: {
    heading: "RSVP",
    intro: "Kindly let us know if you can join us.",
    deadlinePrefix: "Please reply by",
    deadline: "[TBD: RSVP deadline]",
    // Formspree URL or Google Apps Script web app URL
    endpoint: "https://script.google.com/macros/s/AKfycbyCcI7DYiMW5GauIuKYyVt_Vh-LOI13NxbEDWQBGyQg-l8u5lm2mLNvxe7jivANWErC/exec",
    typeLegend: "Who is replying?",
    individual: "Just me",
    family: "Will accompany as a family",
    familyName: "Family name",
    members: "Number of family members",
    firstName: "First name",
    lastName: "Last name",
    attendingLegend: "Will you join us?",
    yes: "Joyfully attending",
    no: "Can't attend",
    wishes: "Wishes",
    submit: "Send RSVP",
    thankYouYes: "Thank you, {name}. We can't wait to celebrate with you.",
    thankYouNo: "Thank you, {name}. You will be missed, and we're grateful for your wishes.",
    noEndpoint: "Online RSVP isn't switched on yet, so your reply has not been sent. Please call or message us instead:",
    failed: "Sorry, your reply could not be sent. Please try again, or call us:",
    helpText: "Need help? Call us"
  },

  contacts: [
    { display: "80750 60916", tel: "+918075060916" },
    { display: "94465 44302", tel: "+919446544302" }
  ],

  footer: {
    signOff: "With love and blessings, the Bang family",   // [TBD] final wording
    compliments: "With compliments: Pratham Bang",
    hashtag: "[TBD: hashtag]"
  }
};
