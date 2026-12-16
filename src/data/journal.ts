export type JournalEntry = {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readingTime: string;
  paragraphs: string[];
  pullQuote: string;
};

export const journalEntries: JournalEntry[] = [
  {
    slug: "the-long-way-home",
    date: "JUNE 18, 2026",
    category: "FIELD NOTES",
    title: "The long way home.",
    excerpt: "On taking the scenic route, listening a little longer and letting the road write its own verse.",
    image: "photo-1500530855697-b586d89ba3ee",
    imageAlt: "An open road winding through a wide, quiet landscape",
    readingTime: "4 MIN READ",
    paragraphs: [
      "There is a particular kind of quiet that only arrives when the road gets a little longer than planned. The signal fades, the playlist runs out, and the landscape starts doing the talking.",
      "I used to think getting somewhere was the point. These days, I am learning to leave a little room around the edges of a plan. The unexpected turn, the small town café, the voice you hear from the next table — they have a way of finding their way into a song.",
      "Somewhere between the last city and the next soundcheck, I pulled over and wrote down a line that had been following me for weeks. It did not become a song that afternoon. It just became a reminder to keep paying attention.",
      "Maybe that is what the long way home gives you: enough space to notice what was already there."
    ],
    pullQuote: "The best part of the journey is sometimes the part you did not plan."
  },
  {
    slug: "why-the-room-matters",
    date: "MAY 02, 2026",
    category: "ON MUSIC",
    title: "Why the room matters.",
    excerpt: "Every space changes a song. A thought on playing softly, listening closely and finding the room's own rhythm.",
    image: "photo-1516280440614-37939bbacd81",
    imageAlt: "A singer sharing a quiet moment with a microphone",
    readingTime: "3 MIN READ",
    paragraphs: [
      "A song can be the same collection of notes and still feel completely different from one room to the next. A low ceiling, a wooden floor, a crowd leaning in — every space brings its own instrument.",
      "In a small room, you hear the breath before the chorus. In a festival field, a single line can travel further than you imagined. Neither is better. They simply ask you to listen differently.",
      "I have started leaving more room in a setlist for the room itself. A pause that lasts one beat longer. A verse played a little quieter. A moment where the audience takes the melody somewhere I could not have taken it alone.",
      "That exchange is the reason I keep coming back to a stage. The room is never just a backdrop. It is part of the music."
    ],
    pullQuote: "A performance begins with a song, but it belongs to everyone in the room."
  },
  {
    slug: "a-thousand-voices",
    date: "MARCH 21, 2026",
    category: "ON THE ROAD",
    title: "A thousand voices.",
    excerpt: "The strange, lovely feeling of hearing a room sing a line back to you.",
    image: "photo-1470229722913-7c0e2dbbafd3",
    imageAlt: "A crowd gathered beneath lights at a live music event",
    readingTime: "5 MIN READ",
    paragraphs: [
      "The first voice you hear from the crowd is easy to miss. It might be someone near the front, a little ahead of the beat, singing a line they know by heart.",
      "Then another joins. Then a few more. Before long, the chorus is no longer yours to carry. It has moved into the room, passed from one person to the next, until the whole place seems to know where it is going.",
      "There is no perfect way to plan for that moment. You can write the song, rehearse the arrangement and hope the night is kind. But the part that stays with you happens somewhere between the stage and the people standing in front of it.",
      "On the way out, I kept thinking about how a song travels. It starts as one person's thought and, sometimes, comes back as a thousand voices. I cannot think of a better reason to keep writing."
    ],
    pullQuote: "A song leaves the stage when the room starts singing it back."
  }
];
