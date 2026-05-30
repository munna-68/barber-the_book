import { useRef } from "react";
import Button from "../components/Button";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useRevealAnimations } from "../hooks/useRevealAnimations";

const crew = [
  {
    name: "Elias Vance",
    role: "Lead Craftsman",
    years: "15 Yrs Exp",
    quote:
      "The chair is my workshop. I don't follow trends; I respect the bone structure.",
    bio: "Elias started in South Chicago under his grandfather’s tutelage. He treats every fade as a piece of sculpture, specializing in straight-razor precision and traditional pompadours.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUZI_-mZIuqCam8ZA7PgX7CLfS1G3R7wch3Hy8wE6UqfEAiCZ77XcjVZLFdFJ_gya9kT7NASsXC7atNIwfMRQUNbwAAvaSndVbNjF3MzapgIuCh4SlPNspa2oOjJdqUmRuBZmR_vWCxOaUHyXw82NTmYwu372a7WTGGeAHoVTG0HChPAksyJIbyHoOf9glf3Y-5w29ahqIgZLl9i8DkAXAFjf8cAkbYfvbnhsPmgbn-CVawVmw-ur2q92xxw-kbbR5YuwLvdmfst8H",
  },
  {
    name: "Silas Thorne",
    role: "Master of Shears",
    quote:
      "There is a rhythm to the blades. If you listen, the hair tells you where it wants to go.",
    bio: "Silas moved from the manufacturing line to the barber line. His background in engineering translates into impeccable symmetry and technical long-tapered cuts.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnxUUYXINDAAlbbd4fnROGrBCybbYR-qzsNiQDdE6nGqvHQQwJ5OGTmx3cm41fPnpT6OT0CYU1eZq24S2duiTe3h7PNJR8quQQ1NwrRFI7Gct1BWItmOweVzz_YUpe0_7nWKlA7CNhdFESCCGAptgh9XFGGqakgcnMoZvC8h_Q-Ltp-vYT_Y-zF8b9gJkxDS6cKzTf9--41C3eQdknqX9noh_DGTjeTH2hf_OEQ9EwIeKSjTr_uquSCdSY7NrEl2KrYE81Ee44SXBLX",
  },
  {
    name: "Marcus Cole",
    role: "Beard Specialist",
    years: "12 Yrs Exp",
    quote: "A man's beard is his signature. I just help him sign it clearly.",
    bio: "Marcus is the shop's resident expert on apothecary and traditional hot-towel shaves. He treats the skin with as much respect as the steel.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmndkmmt7h48hyT207m1i0NVDqAqKtAHMku0pq2ZzMdBx9dplVbEnv_e-GZOtzOhgLDxODnC9W6VPDqUmBRY6t4HVOQaBT3lMLZOcJ3j9KUnCbFrIhgbSugr0tEZWcYqhHdHdS2Il28fjtFBEDATyNyIcDrW6BZ9F-kcfBNzg1_aUIfPrGmF9KyJORj_PYiQ895N-sQK0zWGxKMJff6ajnr9wUu2CoT3dhLvjoD7rHEtGNtqnXNX4P4r0k9yUK1uVEBdDlhF3osdrV",
  },
];

export default function CrewPage() {
  const pageRef = useRef(null);
  useRevealAnimations(pageRef);

  return (
    <main ref={pageRef} className="overflow-hidden">
      <Navbar />

      <section className="mx-auto max-w-[1400px] px-4 py-12 md:px-16 md:py-16">
        <header className="max-w-4xl space-y-4">
          <div className="text-reveal-wrap">
            <span
              className="block font-mono text-[12px] uppercase tracking-[0.2em] text-secondary"
              data-reveal-text
            >
              Hand-Tooled Excellence
            </span>
          </div>
          <div className="text-reveal-wrap">
            <h1
              className="text-[clamp(3rem,8vw,5.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.05em]"
              data-reveal-text
            >
              The Crew
            </h1>
          </div>
          <div className="text-reveal-wrap">
            <p
              className="max-w-2xl text-[18px] leading-[1.65] text-on-surface-variant md:text-[16px]"
              data-reveal-text
            >
              We aren't just barbers. We are neighborhood craftsmen dedicated to
              the grit and heritage of the trade. Every cut is a dialogue
              between the tool and the grain.
            </p>
          </div>
        </header>

        <div className="mt-10 h-0.5 w-full bg-on-surface" />

        <section
          className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          data-reveal-stagger
        >
          {crew.map((member) => (
            <article key={member.name} className="flex flex-col" data-reveal-item>
              <div className="relative mb-4 aspect-[3/4] overflow-hidden border-2 border-on-surface">
                <img
                  src={member.src}
                  alt={member.name}
                  className="h-full w-full object-cover grayscale contrast-125 transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 bg-primary px-4 py-2 font-mono text-[12px] uppercase tracking-[0.18em] text-on-primary">
                  {member.role}
                </div>
              </div>
              <div className="mb-2 flex items-baseline justify-between gap-4 border-b border-on-surface pb-2">
                <h2 className="text-2xl font-bold uppercase tracking-[-0.03em]">
                  {member.name}
                </h2>
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                  {member.years}
                </span>
              </div>
              <p className="mb-4 text-[16px] leading-[1.65] italic text-on-surface-variant">
                “{member.quote}”
              </p>
              <p className="text-[16px] leading-[1.65] text-on-surface-variant">
                {member.bio}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:border-r-2 lg:border-on-surface lg:pr-6">
            <div className="text-reveal-wrap">
              <h2
                className="text-[clamp(2rem,4vw,2.75rem)] font-bold uppercase tracking-[-0.03em]"
                data-reveal-text
              >
                More than a haircut.
              </h2>
            </div>
            <p className="mt-4 max-w-md text-[16px] leading-[1.65] text-on-surface-variant">
              We believe in the shop as a third place. A spot for conversation,
              a cold beer, and a sense of belonging.
            </p>
          </div>

          <div
            className="lg:col-span-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6"
            data-reveal-stagger
          >
            <div
              className="border-2 border-on-surface bg-surface p-6"
              data-reveal-item
            >
              <div className="mb-3 font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                Tuesday Nights
              </div>
              <h3 className="mb-2 text-2xl font-bold uppercase tracking-[-0.03em]">
                Vintage Vinyl Tuesdays
              </h3>
              <p className="text-[16px] leading-[1.65] text-on-surface-variant">
                Bring your own wax. We spin records all night. Draft beer is on
                us with any service booked after 6 PM.
              </p>
            </div>

            <div
              className="border-2 border-on-surface bg-surface p-6"
              data-reveal-item
            >
              <div className="mb-3 font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                Every Thursday
              </div>
              <h3 className="mb-2 text-2xl font-bold uppercase tracking-[-0.03em]">
                The Chess Club
              </h3>
              <p className="text-[16px] leading-[1.65] text-on-surface-variant">
                Serious play only. Open tables from 4 PM. Winner keeps their
                seat; losers wait their turn for the chair.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-10 flex justify-center">
          <Button to="/book-a-cut" variant="primary" className="px-8 py-4">
            Book With The Crew
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
