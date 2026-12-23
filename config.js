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
  places: { opening: 0, player: 3, cover: 3, page: 5, four: [0, 4, 2, 7], quote: 6, wall: [0, 3, 8, 6, 4, 1, 2], hidden: 8, badge: 1, phone: 4 },

  intro: "Every picture in this strip is a small thank you. For the time, the patience and all the things you did without being asked.",

  letter: [
    "Happy birthday to the strongest man I know. People see your serious look, your proud moustache and your rings. I see the softest heart behind them.",
    "Everything I am today began with you. You worked hard so that my life could be easier, and you carried your worries quietly so that I would never have to feel them.",
    "I may not say it often, but I notice it all, and I am grateful for every bit of it. Your dreams for me are my dreams now.",
    "May Allah bless you with good health, a long life and endless happiness. I am so proud to be your daughter. I love you, Baba."
  ],

  reasons: [
    "You make every place feel safe",
    "You give the best advice",
    "You always believe in me",
    "You keep your word",
    "You are my favourite person to call"
  ],

  promises: [
    { title: "I will always be obedient", note: "Your words will guide me, and I will always respect them." },
    { title: "I will fulfil your dreams", note: "Every dream you have seen for me, I will work hard to make true." },
    { title: "I will make you proud", note: "You will always be able to say, with a smile, that I am your daughter." },
    { title: "I will always stand by you", note: "You have taken care of me all my life. Now it is my turn." }
  ],

  chat: [
    "Happy birthday, Baba",
    "I wanted to make you something you could keep.",
    "Thank you for everything you do, and for everything you never mention.",
    "I love you. Now come and cut the cake."
  ]
};
