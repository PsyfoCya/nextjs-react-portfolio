import Link from "next/link";
import Header from "./Header";
import Video from "./Video";

interface FeaturedCardProps {
  title: string;
  tag: string;
  video: string;
  poster: string;
  active: boolean;
  /** Live site for the project. Falls back to a non-interactive card. */
  link?: string;
}

const FeaturedCard = ({
  title,
  tag,
  video,
  poster,
  active,
  link,
}: FeaturedCardProps) => {
  const body = (
    <div className="gradient-ring link w-full h-full shadow-lg rounded-3xl cursor-pointer flex flex-col gap-2 flex-nowrap p-2">
      {/* Header */}
      <Header title={title} tag={tag} />

      {/* Body */}
      <div className="relative h-[340px] w-full items-center justify-center rounded-3xl border border-border p-6 sm:h-[440px] lg:h-[550px]">
        {/* Video */}
        <Video video={video} poster={poster} active={active} title={title} />
      </div>
    </div>
  );

  if (!link) return body;

  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${title}`}
      className="block h-full"
    >
      {body}
    </Link>
  );
};

export default FeaturedCard;
