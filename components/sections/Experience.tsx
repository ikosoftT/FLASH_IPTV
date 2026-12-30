import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  AudioLines,
  Check,
  Clapperboard,
  Layers3,
  Monitor,
  MonitorPlay,
  Play,
  Smartphone,
  Tv,
} from "lucide-react";
import type { Film } from "@/lib/server/movies";

export function Experience({ films }: { films: Film[] }) {
  const [main, second, quality, live] = films;
  return (
    <>
      <div className="site-device-strip">
        <div className="site-container">
          <div className="site-device-list" data-reveal data-reveal-from="left">
            {[
              { icon: Tv, label: "Smart TV" },
              { icon: Play, label: "Fire TV" },
              { icon: MonitorPlay, label: "Android TV" },
              { icon: Smartphone, label: "iOS & Android" },
              { icon: Monitor, label: "Windows & Mac" },
            ].map((device) => (
              <span key={device.label}>
                <device.icon size={17} strokeWidth={1.7} /> {device.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <section id="discover" className="site-discover">
        <div className="site-container">
          <div className="site-section-heading" data-reveal>
            <div>
              <h2>
                Live channels.
                <br />
                <span>Movies. Series. Sports.</span>
              </h2>
            </div>
            <p>
              For the sports fan. The film lover. The just-one-more-episode
              person.
              <br />
              An entire world of entertainment, with room for everyone.
            </p>
          </div>
          <div className="site-feature-bento">
            <Link
              href="/channels"
              className="site-bento-card main"
              data-reveal
              data-reveal-from="left"
            >
              <div className="site-poster-stage">
                <figure className="site-poster-frame back">
                  <Image
                    src={second.cover}
                    alt={`Movie poster for ${second.title}`}
                    fill
                    unoptimized
                    sizes="(max-width: 650px) 36vw, 180px"
                  />
                </figure>
                <figure className="site-poster-frame front">
                  <Image
                    src={main.cover}
                    alt={`Movie poster for ${main.title}`}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 650px) 42vw, 210px"
                  />
                </figure>
              </div>
              <div className="site-bento-copy">
                <h3>
                  Your movie library.
                  <br />
                  Ready when you are.
                </h3>
                <p>
                  Discover movies and series across a wide range of genres.
                  <br />
                  Your watchlist just got a little more interesting.
                </p>
              </div>
            </Link>
            <Link
              href="/features"
              className="site-bento-card quality"
              data-reveal
              data-reveal-from="right"
              style={{ ["--reveal-delay" as string]: "80ms" }}
            >
              <div className="site-bento-copy">
                <h3>In beautifully clear detail.</h3>
                <p>HD, FHD, and 4K on compatible content and devices.</p>
              </div>
              <figure className="site-poster-frame compact">
                <Image
                  src={quality.cover}
                  alt={`Movie poster for ${quality.title}`}
                  fill
                  unoptimized
                  sizes="(max-width: 650px) 30vw, 150px"
                />
              </figure>
            </Link>
            <Link
              href="/channels"
              className="site-bento-card live"
              data-reveal
              data-reveal-from="left"
              style={{ ["--reveal-delay" as string]: "140ms" }}
            >
              <div className="site-bento-copy">
                <h3>Live sports. As they happen.</h3>
                <p>Live sports, news, and channels from around the world.</p>
              </div>
              <figure className="site-poster-frame compact">
                <Image
                  src={live.cover}
                  alt={`Movie poster for ${live.title}`}
                  fill
                  unoptimized
                  sizes="(max-width: 650px) 30vw, 150px"
                />
              </figure>
            </Link>
          </div>
          <div className="site-discover-foot">
            <Link href="/channels" className="site-text-link">
              Explore IPTV channel categories <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="site-devices-section site-container">
        <div
          className="site-devices-art site-devices-photo"
          data-reveal
          data-reveal-from="left"
        >
          <Image
            src={films[4].cover}
            alt={`Movie poster for ${films[4].title}`}
            fill
            unoptimized
            sizes="(max-width: 650px) 100vw, 50vw"
          />
        </div>
        <div
          className="site-devices-copy"
          data-reveal
          data-reveal-from="right"
          style={{ ["--reveal-delay" as string]: "110ms" }}
        >
          <h2>
            Great things.
            <br />
            <span>
              Small screens.
              <br />
              Big screens.
            </span>
          </h2>
          <p>
            Your entertainment should fit your life. Set up on a compatible
            Smart TV, streaming stick, phone, or computer—with a little help
            from our team.
          </p>
          <ul>
            <li>
              <Check size={15} /> Choose plans for 1, 2, or 3 simultaneous
              devices.
            </li>
            <li>
              <Check size={15} /> Keep your favourites close with EPG support.
            </li>
            <li>
              <Check size={15} /> Get personal help with your player and setup.
            </li>
          </ul>
          <Link href="/support#guides" className="site-text-link">
            Find your setup <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="site-how">
        <div className="site-container">
          <div className="site-section-heading" data-reveal>
            <div>
              <h2>
                Less setup.
                <br />
                <span>More settling in.</span>
              </h2>
            </div>
            <Link href="/free-trial" className="site-text-link">
              Try it first <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="site-how-grid">
            {[
              {
                number: "01",
                icon: Layers3,
                title: "Find your fit.",
                body: "Choose the number of screens and a plan that feels right for you.",
              },
              {
                number: "02",
                icon: AudioLines,
                title: "Say hello.",
                body: "Message our team on WhatsApp. We’ll guide you through activation.",
              },
              {
                number: "03",
                icon: Clapperboard,
                title: "Make yourself at home.",
                body: "Add your account to a compatible player. Get comfortable. Press play.",
              },
            ].map((item) => (
              <div
                key={item.number}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${Number(item.number) * 90}ms` }}
              >
                <div>
                  <span>{item.number}</span>
                  <item.icon size={22} strokeWidth={1.5} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
