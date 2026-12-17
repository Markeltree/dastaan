import Logo, { LogoMark } from "./Logo";
import { Arrow, External, SplitHeading } from "./Effects";
import { Plates, ReviewSlider, Stats } from "./Interactive";
import { SocialIcons } from "./Header";
import { brand, categories, hours, images, marqueeWords, nav, signatures } from "@/lib/data";

const d = (s: number) => ({ ["--d" as string]: `${s}s` });

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" />
      <div className="hero__mark"><LogoMark size={760} /></div>
      <div>
        <span className="eyebrow fade-up" style={d(0.2)}>{brand.tagline}</span>
        <h1 className="hero__title" aria-label={brand.name}>
          {brand.name.split("").map((c, i) => (
            <span key={i} className="ch" style={{ ["--i" as string]: i }}>{c}</span>
          ))}
        </h1>
        <p className="hero__copy fade-up" style={d(1.1)}>
          Stories of the subcontinent told through fire, spice and slow cooking — a dining room where every plate has somewhere it comes from.
        </p>
        <div className="hero__actions fade-up" style={d(1.35)}>
          <a href="#cuisine" className="btn btn--ghost btn--lg">View menu</a>
          <a href="#reserve" className="btn btn--gold btn--lg">Reserve a table <Arrow /> <External /></a>
        </div>
      </div>
      <a href="#story" className="scroll-cue fade-up" style={d(1.8)}>BEGIN THE STORY<i /></a>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="story">
      <div className="wrap about">
        <div className="about__img" data-reveal="zoom">
          <img src={images.about} alt="The Dastaan dining room" data-parallax="0.08" />
        </div>
        <div>
          <span className="eyebrow" data-reveal>What is Dastaan?</span>
          <SplitHeading text="A word that means" gold="a story." />
          <p data-reveal style={d(0.15)}>
            Every dish begins somewhere — a market lane, a grandmother&apos;s kitchen, a railway platform at dawn. Food is memory, culture and history served warm.
          </p>
          <p data-reveal style={d(0.25)}>
            &lsquo;Dastaan&rsquo; gathers those stories and tells them through regional Indian cooking, made with care in every detail of food, service and atmosphere.
          </p>
          <blockquote className="quote" data-reveal style={d(0.35)}>
            <p>Come for a meal, stay for the story — a place for gatherings, celebrations and quiet evenings alike.</p>
            <cite>— The Dastaan promise</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export function Masterpieces() {
  return (
    <section className="section" style={{ paddingBottom: 40 }}>
      <div className="wrap center">
        <span className="eyebrow" data-reveal>The masterpieces</span>
        <SplitHeading text="Crafted icons &" gold="signature plates." />
      </div>
      <Plates />
      <div className="center" data-reveal>
        <a href="#signatures" className="btn btn--ghost">View the full gallery <Arrow /></a>
      </div>
    </section>
  );
}

const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c.8 7 4.2 11 12 12-7.8 1-11.2 5-12 12-.8-7-4.2-11-12-12 7.8-1 11.2-5 12-12z" /></svg>
);

export function Band() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div className="band" aria-hidden="true">
      <div className="band__track">
        {[0, 1].map((k) => (
          <div key={k} style={{ display: "flex" }}>
            {row.map((w, i) => (
              <span className="band__item" key={i}>{w}<Star /></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Cuisine() {
  return (
    <section className="section" id="cuisine">
      <div className="wrap">
        <span className="eyebrow" data-reveal>The cuisine</span>
        <SplitHeading text="Explore the menu," gold="course by course." />
        <p className="lead" data-reveal style={d(0.2)}>
          From the tandoor&apos;s fire to pots left to simmer all afternoon — biryani, grills, garden dishes and more, each chapter of the menu with its own story.
        </p>
        <div className="cats">
          {categories.map((c, i) => (
            <a href="#signatures" className="cat" key={c.title} data-reveal style={d(i * 0.08)}>
              <div className="cat__img"><img src={c.img} alt={c.title} loading="lazy" /></div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Feast() {
  return (
    <div className="bleed">
      <div className="bleed__img" data-parallax="0.18">
        <img src={images.feast} alt="" loading="lazy" />
      </div>
      <div className="bleed__inner">
        <span className="eyebrow" data-reveal style={{ justifyContent: "center" }}>From our kitchen</span>
        <SplitHeading text="A feast worth" gold="gathering for." />
        <p className="lead" data-reveal style={{ ...d(0.2), marginInline: "auto" }}>
          Curries, grills, biryani and breads straight from the tandoor — carried to the table under lantern light.
        </p>
      </div>
    </div>
  );
}

export function Signatures() {
  return (
    <section className="section" id="signatures">
      <div className="wrap">
        <div className="sig-head">
          <div>
            <span className="eyebrow" data-reveal>The signatures</span>
            <SplitHeading text="Dishes with" gold="a story to tell." />
          </div>
          <p className="lead" data-reveal>A few of the tales our guests come back for.</p>
        </div>
        <div className="sig-grid">
          {signatures.map((s, i) => (
            <article key={s.title} className={`sig-cell sig--${s.span}`} data-reveal style={d((i % 2) * 0.12)}>
              <div data-tilt className="sig">
                <img src={s.img} alt={s.title} loading="lazy" />
                <span className="sig__tag">{s.tag}</span>
                <div className="sig__body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <span className="sig__shine" />
              </div>
            </article>
          ))}
        </div>
        <div className="actions-row" data-reveal>
          <a href="#cuisine" className="btn btn--ghost">Explore the full menu <Arrow /></a>
          <a href="#" className="btn btn--ghost">Download food menu</a>
          <a href="#" className="btn btn--ghost">Download drinks menu</a>
        </div>
      </div>
    </section>
  );
}

export function TaleSoFar() {
  return (
    <section className="section">
      <div className="wrap center">
        <span className="eyebrow" data-reveal>The tale so far</span>
        <SplitHeading text="A story worth" gold="telling." />
        <Stats />
      </div>
    </section>
  );
}

export function Room() {
  const [a, b, c] = images.room;
  return (
    <section className="section">
      <div className="wrap room">
        <div>
          <span className="eyebrow" data-reveal>The room</span>
          <SplitHeading text="Under the" gold="lanterns." />
          <p data-reveal style={d(0.15)}>
            Step in and the city falls away. Brass lanterns glow overhead; deep navy velvet, warm wood and marble set the scene for a long, unhurried evening.
          </p>
          <p data-reveal style={d(0.25)}>
            A place for gathering and celebration — designed so every meal feels like an occasion.
          </p>
          <div data-reveal style={{ ...d(0.35), marginTop: 30 }}>
            <a href="#reserve" className="btn btn--gold">Book your table <Arrow /> <External /></a>
          </div>
        </div>
        <div className="room__grid">
          <div className="room__col">
            <figure className="tile tile--tall" data-reveal="zoom" style={{ margin: 0 }}>
              <img src={a.src} alt={a.label} loading="lazy" />
              <span>{a.label}</span>
            </figure>
          </div>
          <div className="room__col">
            <figure className="tile tile--sq" data-reveal="zoom" style={{ margin: 0, ...d(0.15) }}>
              <img src={b.src} alt={b.label} loading="lazy" />
              <span>{b.label}</span>
            </figure>
            <figure className="tile tile--sq" data-reveal="zoom" style={{ margin: 0, ...d(0.3) }}>
              <img src={c.src} alt={c.label} loading="lazy" />
              <span>{c.label}</span>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="reviews">
      <div className="reviews__bg" data-parallax="0.12">
        <img src={images.reviews} alt="" loading="lazy" />
      </div>
      <div className="rating" data-reveal>
        <span className="rating__num">4.9</span>
        <span className="rating__meta">
          <span className="stars">★★★★★</span>
          <br />
          Loved by our guests
        </span>
      </div>
      <ReviewSlider />
    </section>
  );
}

export function PrivateDining() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="pd" data-reveal>
          <div className="pd__img"><img src={images.privateDining} alt="Guests sharing dishes" data-parallax="0.08" loading="lazy" /></div>
          <div className="pd__body">
            <span className="eyebrow" style={{ justifyContent: "center" }}>Private dining & celebrations</span>
            <SplitHeading text="Let the story begin —" gold="together." />
            <p className="lead" style={{ marginInline: "auto" }}>
              Birthdays, family gatherings, business dinners or a table for two that deserves the whole room. Tell us the occasion and we&apos;ll shape the evening around it.
            </p>
            <div style={{ marginTop: 30 }}>
              <a href="#reserve" className="btn btn--gold btn--lg">Enquire now <Arrow /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Reserve() {
  return (
    <section className="section" id="reserve">
      <div className="wrap">
        <span className="eyebrow" data-reveal>Your table awaits</span>
        <SplitHeading text="Two ways to" gold="taste the tale." />
        <div className="ways">
          <div className="way" data-reveal>
            <small>DINE IN</small>
            <h3>Reserve a Table</h3>
            <p>Join us under the lanterns in {brand.city}. Instant confirmation.</p>
            <div className="way__spacer" />
            <a href="#" className="btn btn--gold btn--lg btn--block">Book a table <Arrow /></a>
          </div>
          <div className="way" data-reveal style={d(0.12)}>
            <small>AT HOME</small>
            <h3>Order Takeaway & Delivery</h3>
            <p>The full Dastaan menu, collected or delivered to your door.</p>
            <p>We deliver within a 4-mile radius of the restaurant.</p>
            <div className="way__spacer" />
            <a href="#" className="btn btn--ghost btn--lg btn--block">Order online <Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="mega" data-inview aria-hidden="true">
        {brand.name.toUpperCase().split("").map((c, i) => (
          <span key={i} style={{ ["--i" as string]: i }}>{c}</span>
        ))}
      </div>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo size={52} />
            <p style={{ maxWidth: 260, marginTop: 14 }}>A Tale of Spice — regional Indian dining in the heart of {brand.city}.</p>
            <form className="signup" action="#">
              <input type="email" placeholder="Join the tale — your email" aria-label="Email" />
              <button type="submit" aria-label="Subscribe"><Arrow /></button>
            </form>
          </div>
          <div>
            <h6>Explore</h6>
            <ul>{nav.slice(1).map((n) => <li key={n}><a href="#top">{n}</a></li>)}</ul>
          </div>
          <div>
            <h6>Hours</h6>
            <div className="hours">
              {hours.map(([day, time]) => (
                <div key={day}><span>{day}</span><b>{time}</b></div>
              ))}
            </div>
          </div>
          <div>
            <h6>Contact & follow</h6>
            <p style={{ margin: "0 0 8px" }}>{brand.address[0]}<br />{brand.address[1]}</p>
            <p style={{ margin: "0 0 8px" }}>{brand.phone}<br />{brand.email}</p>
            <ul style={{ marginBottom: 18 }}>
              <li><a href="#reserve">Reserve a table</a></li>
              <li><a href="#reserve">Order takeaway</a></li>
            </ul>
            <SocialIcons />
          </div>
        </div>
        <div className="foot__base">
          <span>© {new Date().getFullYear()} Dastaan — A Tale of Spice. All rights reserved.</span>
          <span>Photography: Unsplash</span>
        </div>
      </div>
    </footer>
  );
}
