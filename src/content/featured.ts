// Posts and articles by other people that feature me (LinkedIn, university pages, news).
// Newest first. Exact date, who posted it, a short plain title, and the link.
// The "Featured" section on the home page appears only when this list has entries.
export interface Featured {
  when: string; // e.g. "17 Dec 2026"
  source: string; // e.g. "LinkedIn · Prof. Elsie Effah Kaufmann"
  title: string;
  href: string;
}

export const featured: Featured[] = [
  {
    when: "23 Dec 2026",
    source: "Instagram · School of Engineering Sciences, University of Ghana",
    title: "Our student team presents an early prototype of a low-cost microscope",
    href: "https://www.instagram.com/p/DhSYR_ijs6_/",
  },
  {
    when: "21 Dec 2026",
    source: "GhanaWeb",
    title: "UG alumni support scholarships: the event where I shared my story",
    href: "https://www.ghanaweb.com/GhanaHomePage/pressreleases/UG-alumni-support-scholarships-donate-Braille-laptops-to-students-2067047",
  },
  {
    when: "19 Sep 2018",
    source: "Joy News · Albert Sore, video, I speak from 3:14",
    title: "As school prefect, speaking about the unsafe classrooms at my junior high school",
    href: "https://www.facebook.com/maestroSore/videos/watch-and-tag-an-old-student-of-bolga-preparatory-school-they-need-to-see-thisit/10212983889532859/",
  },
];
