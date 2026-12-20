// What's in the "Reading" side panel: books I've read, books I want to read
// (both shown as covers), and articles (a list). Covers live in `public/books/`.
// Books without a cover are left out on purpose, so `cover` is required.
// Add one = add one object below. A book moves from WANT_TO_READ to BOOKS once
// it's read; don't list it in both.

export type Book = {
  title: string;
  author: string;
  /** Path under /public, e.g. "/books/atomic-habits.jpg". */
  cover: string;
};

export type Article = {
  title: string;
  author: string;
  /** Optional link. Without one the title is plain text. */
  href?: string;
};

export const BOOKS: Book[] = [
  {
    title: "Kissinger's Shadow",
    author: "Greg Grandin",
    cover: "/books/kissingers-shadow.jpg",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    cover: "/books/the-psychology-of-money.jpg",
  },
  {
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    cover: "/books/the-48-laws-of-power.jpg",
  },
  {
    title: "The Winner Effect",
    author: "Ian Robertson",
    cover: "/books/the-winner-effect.jpg",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    cover: "/books/atomic-habits.jpg",
  },
];

export const WANT_TO_READ: Book[] = [
  {
    title: "Breath: The New Science of a Lost Art",
    author: "James Nestor",
    cover: "/books/breath.jpg",
  },
  {
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    cover: "/books/think-and-grow-rich.jpg",
  },
  {
    title: "How to Win Friends and Influence People",
    author: "Dale Carnegie",
    cover: "/books/how-to-win-friends-and-influence-people.jpg",
  },
  {
    title: "Make Time",
    author: "Jake Knapp and John Zeratsky",
    cover: "/books/make-time.jpg",
  },
  {
    title: "Feel-Good Productivity",
    author: "Ali Abdaal",
    cover: "/books/feel-good-productivity.jpg",
  },
  {
    title: "Hyperfocus",
    author: "Chris Bailey",
    cover: "/books/hyperfocus.jpg",
  },
  {
    title: "The Pathless Path",
    author: "Paul Millerd",
    cover: "/books/the-pathless-path.jpg",
  },
  {
    title: "The 3 Alarms",
    author: "Eric Partaker",
    cover: "/books/the-3-alarms.jpg",
  },
];

export const ARTICLES: Article[] = [
  {
    title: "Do Things That Don't Scale",
    author: "Paul Graham",
    href: "https://paulgraham.com/ds.html",
  },
  {
    title: "The Psychology of Climate Anxiety",
    author: "Joseph Dodds",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8499625/",
  },
  {
    title: "Progress Measures for Grokking via Mechanistic Interpretability",
    author: "Neel Nanda et al.",
    href: "https://arxiv.org/abs/2301.05217",
  },
  {
    title:
      "SCALO: An Accelerator-Rich Distributed System for Scalable Brain-Computer Interfacing",
    author: "Karthik Sriram et al.",
    href: "https://dl.acm.org/doi/10.1145/3579371.3589107",
  },
];
