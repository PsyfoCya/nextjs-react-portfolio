export interface FeaturedProject {
  title: string;
  /** Shown top-right on the card. */
  tag: string;
  video: string;
  /** First-frame still, shown while the clip loads. */
  poster: string;
  /** Live site, when there is one to link to. */
  link?: string;
}

/**
 * The project shown full-width above the row of smaller cards.
 *
 * Named rather than reached for as `featuredData[0]`, which the section did
 * while the expandable row did `.slice(1)` — the split was real but implicit,
 * and an empty array would have crashed the page.
 */
export const leadProject: FeaturedProject = {
  title: "Previous Portfolio Site",
  tag: "Mar 2024",
  video:
    "https://cdn.dribbble.com/userupload/14984112/file/large-3660bda7ad875374cc33a794213fbbbe.mp4",
  poster: "/videos/previous-portfolio.jpg",
  link: "https://siyabonga-hadebe.netlify.app",
};

/** The rest, rendered as the expandable row. */
export const supportingProjects: FeaturedProject[] = [
  {
    title: "Dronoticz",
    tag: "Jul 2023",
    video: "/videos/dronoticz.mp4",
    poster: "/videos/dronoticz.jpg",
    link: "https://psyfo-c-ya.github.io/dronoticz.github.io",
  },
  {
    title: "School Blog Web App LP",
    tag: "Nov 2023",
    video: "/videos/school-blog.mp4",
    poster: "/videos/school-blog.jpg",
    link: "https://tshimologong-secondary-school.netlify.app",
  },
  {
    title: "Simon Says",
    tag: "Feb 2023",
    video: "/videos/simon-says.mp4",
    poster: "/videos/simon-says.jpg",
    link: "https://psyfo-c-ya.github.io/simon-game/",
  },
  {
    title: "Invitation Card",
    tag: "Feb 2023",
    video: "/videos/invitation-card.mp4",
    poster: "/videos/invitation-card.jpg",
  },
];

const featuredData: FeaturedProject[] = [leadProject, ...supportingProjects];

export default featuredData;
