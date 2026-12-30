import Image from "next/image";

type Props = {
  title: string;
  accent: string;
  description: string;
  posters: [string, string, string];
  id?: string;
};

export function CinemaHeader({
  title,
  accent,
  description,
  posters,
  id,
}: Props) {
  return (
    <header id={id} className="cinema-header site-container">
      <div data-reveal data-reveal-from="left">
        <h1>
          {title}
          <br />
          <span>{accent}</span>
        </h1>
        <p>{description}</p>
      </div>
      <div
        className="cinema-display"
        aria-hidden="true"
        data-reveal
        data-reveal-from="right"
        style={{ ["--reveal-delay" as string]: "120ms" }}
      >
        {posters.map((poster) => (
          <div key={poster}>
            <Image
              src={`/imgs/posters/${poster}.webp`}
              alt=""
              fill
              sizes="(max-width: 700px) 24vw, 13vw"
            />
          </div>
        ))}
      </div>
    </header>
  );
}
