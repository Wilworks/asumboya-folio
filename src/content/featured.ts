// Posts and articles by other people that feature me (LinkedIn, university pages, news).
// Newest first. Exact date, who posted it, a short plain title, and the link.
// The "Featured" section on the home page appears only when this list has entries.
export interface Featured {
  when: string; // e.g. "17 Dec 2026"
  source: string; // e.g. "LinkedIn · Prof. Elsie Effah Kaufmann"
  title: string;
  href: string;
}

export const featured: Featured[] = [];
