// Everything personal lives here. Change only the text inside the quotes.
const CONFIG = {
  papa: "Baba",
  from: "Aina Noor",
  age: "",        // write his new age, e.g. "55", to show it in big numbers after the countdown

  // The pictures. "small" is a square black and white copy for the moving ribbon.
  // "face" is where the face is: [across, down], from 0 to 1, so it is never cropped out.
  // With src: "" a drawing is shown instead.
  photos: [
    { src: "photos/1.jpg", small: "photos/small-1.jpg", face: [0.44, 0.55], caption: "The thinker" },
    { src: "photos/2.jpg", small: "photos/small-2.jpg", face: [0.45, 0.36], caption: "That look" },
    { src: "photos/3.jpg", small: "photos/small-3.jpg", face: [0.71, 0.54], caption: "Always composed" },
    { src: "photos/4.jpg", small: "photos/small-4.jpg", face: [0.53, 0.42], caption: "Too cool" },
    { src: "photos/5.jpg", small: "photos/small-5.jpg", face: [0.27, 0.41], caption: "At ease" },
    { src: "photos/6.jpg", small: "photos/small-6.jpg", face: [0.58, 0.42], caption: "Deep in thought" },
    { src: "photos/7.jpg", small: "photos/small-7.jpg", face: [0.53, 0.33], caption: "Together" },
    { src: "photos/8.jpg", small: "photos/small-8.jpg", face: [0.47, 0.3], caption: "Side by side" },
    { src: "photos/9.jpg", small: "photos/small-9.jpg", face: [0.52, 0.31], caption: "Always there" }
  ],

  // Which picture goes where. 0 is the first picture in the list above.
  places: { opening: 2, player: 3, cover: 3, page: 5, four: [0, 4, 2, 7], quote: 6, wall: [0, 3, 8, 6, 4, 1, 2], hidden: 8, badge: 1, phone: 4 },

  intro: "Every picture in this strip is a small thank you. For the time, the patience and all the things you did without being asked.",

  letter: [
    "Today is yours, so please sit down and let everyone else do the running around for once.",
    "Thank you for the quiet things. For asking if I have eaten, for waiting up, for fixing what broke and never making a fuss about it.",
    "I hope this year brings you good health and plenty of reasons to laugh. You deserve every bit of it."
  ],

  reasons: [
    "You make every place feel safe",
    "You give the best advice",
    "You always believe in me",
    "You keep your word",
    "You are my favourite person to call"
  ],

  promises: [
    { title: "A perfect cup of chai", note: "Brought to your chair" },
    { title: "Patient phone help", note: "As many times as you like" },
    { title: "An evening of your choice", note: "Your film, no arguments" },
    { title: "A long walk together", note: "You choose the route" }
  ],

  chat: [
    "Happy birthday, Baba",
    "I wanted to make you something you could keep.",
    "Thank you for everything you do, and for everything you never mention.",
    "I love you. Now come and cut the cake."
  ]
};
