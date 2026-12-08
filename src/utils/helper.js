const firstNames = [
  "Aarav",
  "Priya",
  "Rohan",
  "Ananya",
  "Vikram",
  "Meera",
  "Aditya",
  "Divya",
  "Siddharth",
  "Kavya",
  "Liam",
  "Maya",
  "Noah",
  "Zoya",
  "Ethan",
  "Sharma",
  "Nair",
  "Verma",
  "Iyer",
  "Rao",
  "Krishnan",
  "Kulkarni",
  "Menon",
  "Joshi",
  "Reddy",
  "Carter",
  "Patel",
  "Bennett",
  "Khan",
  "Brooks",
];

export const getRandomName = () => {
  const first = firstNames[Math.floor(Math.random() * firstNames.length)];
  return `${first}`;
};



const chatMessagesWithEmojis = [
  "Hello world... 👋",
  "This track is 🔥🎶",
  "Great visuals! 😍✨",
  "Anyone watching from Hyderabad? 📍🙌",
  "So good!! 💯👏",
  "Chills every time this part hits 😭🔥",
  "On repeat all day 🎧🔁",
  "Massive W 🙌🔥",
  "Love the energy in this! ⚡💃",
  "Who’s here in 2026? 👀🚀",
  "Pure magic ✨🎵",
  "Turning the volume all the way up 🔊🔥"
];

export const getRandomMessage = () => {
  return chatMessagesWithEmojis[
    Math.floor(Math.random() * chatMessagesWithEmojis.length)
  ];
}