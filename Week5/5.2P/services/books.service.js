const books = [
  {
    id: "b1",
    title: "The Three-Body Problem",
    author: "Liu Cixin",
    year: 2008,
    genre: "Science Fiction",
    summary:
      "The Three-Body Problem is the first novel in the Remembrance of Earth's Past trilogy. The series portrays a fictional past, present, and future wherein\nEarth encounters an alien civilization from a nearby system of three Sun-like\nstars orbiting one another, a representative example of the three-body problem\nin orbital mechanics.",
  },
  {
    id: "b2",
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    year: 1847,
    genre: "Classic",
    summary:
      "An orphaned governess confronts class, morality, and love at Thornfield\nHall, uncovering Mr. Rochester’s secret and forging her own independence.",
  },
  {
    id: "b3",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    genre: "Classic",
    summary:
      "Elizabeth Bennet and Mr. Darcy navigate pride, misjudgement, and social\nexpectations in a sharp study of manners and marriage.",
  },
  {
    id: "b4",
    title: "The English Patient",
    author: "Michael Ondaatje",
    year: 1992,
    genre: "Historical Fiction",
    summary:
      "In a ruined Italian villa at the end of WWII, four strangers with\nintersecting pasts confront memory, identity, and loss.",
  },
  {
    id: "b5",
    title: "Small Gods",
    author: "Terry Pratchett",
    year: 1992,
    genre: "Fantasy",
    summary:
      "In Omnia, the god Om returns as a tortoise, and novice Brutha must\nconfront dogma, empire, and the nature of belief. The Discworld is flat and is orbited by its sun, but Omnian\ndoctrine says that the world is round and orbits the sun.",
  },
];

function getAllBooks() {
  return books;
}

function getBookById(id) {
  return books.find((b) => b.id === id);
}

module.exports = {
  getAllBooks,
  getBookById,
};
