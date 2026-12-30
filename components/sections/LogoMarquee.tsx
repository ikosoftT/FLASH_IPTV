import Image from "next/image";

const logos = [
  { name: "beIN SPORTS", src: "/imgs/logos/bein-sports.svg" },
  { name: "Netflix", src: "/imgs/logos/netflix.svg" },
  { name: "HBO", src: "/imgs/logos/hbo.png" },
  { name: "ESPN", src: "/imgs/logos/espn.png" },
  { name: "Sky Sports", src: "/imgs/logos/sky-sports.png" },
  { name: "DAZN", src: "/imgs/logos/dazn.png" },
  { name: "Disney+", src: "/imgs/logos/disney-plus.svg" },
  { name: "Prime Video", src: "/imgs/logos/prime-video.webp" },
  { name: "TNT Sports", src: "/imgs/logos/tnt-sports.png" },
  { name: "Canal+", src: "/imgs/logos/canal-plus.png" },
];

export function LogoMarquee() {
  return (
    <section
      className="logo-marquee-section"
      aria-label="Popular entertainment brand references"
    >
      <div className="site-container">
        <div className="site-section-heading" data-reveal>
          <div>
            <h2>Popular names.</h2>
          </div>
          <p>Brand references. Availability varies by region.</p>
        </div>
      </div>
      <div className="logo-marquee-viewport">
        <div className="logo-marquee-track">
          {[...logos, ...logos].map((logo, i) => (
            <div
              className="logo-marquee-item"
              key={`${logo.name}-${i}`}
              aria-hidden={i >= logos.length ? true : undefined}
            >
              <Image
                src={logo.src}
                alt={i < logos.length ? logo.name : ""}
                width={124}
                height={44}
                unoptimized
                loading="eager"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
