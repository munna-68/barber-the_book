import Image from "next/image";
import { Button } from "@/components/button";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

const crew = [
  {
    name: "Elias Vane",
    role: "Master Barber / Founder",
    years: "12 Yrs",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAs2HdW_JFDbdpo0kJBzq-fP2fldMGfzyPhRvcGRJp5KJ7KDwgkS832GzSPreq3SuVAoYSoZpSU-3fdKOXON3HXfy-iBPcN7XJHe1QG8Zo43dAXM5wM-_Hz1xTV-EDsnhsY11a7ICC_7d2_48H8axtqNvr6ZUkGBcQnahQqsZwF_uDn31x7SLGoKRcGwivhpZb3ADUhbgvNGg42jPTvibKwp91-brZ7H92BiiSBgIY_JE3bdRFnMT7FdKZUzTyQURBM3ql2zGDXE31u",
    alt: "Portrait of a male barber with intricate tattoos and a focused expression, wearing a clean apron in a gritty editorial black and white style.",
  },
  {
    name: "Sarah Chen",
    role: "Technical Lead",
    years: "8 Yrs",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBz1f7_PsKNZWW90H3JhbDs8agJ0ZuNOjyOy5U4CxqzzZrB493PMAyq9TaofAqVckCeZCsbwTmwzu3zwB0MXOGH4_PFxhtyKHRkjwKr3cVlrvTvS8At0hGEpNQBQwUjQUoo2ppoh0NRf3-AngkY66f9Vldz5qw9t_RbDraEtN77goplLZcYYty783t5WXRqr6W9uNu5zD2FCRXm6WuyRkVofUjVQN_g1Zy5zJUGxtLaLT5lLpXNCNMB81irsUWMUFxXPsdALsk1txs9",
    alt: "Editorial portrait of a female barber with short styled hair and a calm, confident expression in dramatic monochrome lighting.",
  },
  {
    name: "Marcus Reed",
    role: "Stylist / Community Liaison",
    years: "5 Yrs",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkHDEqYWgbKnsqtuwFb-gEQF70wXnFEd9UNRnPWYqy2j6reNBXmWeLhuAjZxjKJEIxuy_5jnrEM9g-thBxhWQ0IOQDZlg-khssavtt9mbeiSaNc5ObqesryCcsMzd1vhjODwWbmpU0rt2GnaGQiD_d-q2Yf2kaSYytoLbOCDe3tEvdLG7lSqN7yogmUCGIr3xBveEuQQ_bekZlmFWFT6G7ubZeBMna87FV9ErvYX3LdNNkJBeIEqz9OtNiwtG9VzT98iPHV5skIwXd",
    alt: "Portrait of a young barber with a warm smile and a well-groomed beard, shot in a high-contrast editorial style.",
  },
];

const homeButtons = [
  { href: "#booking", label: "Secure a Chair", variant: "primary" as const },
  { href: "#services", label: "Our Story", variant: "secondary" as const },
];

export default function HomePage() {
  return (
    <main id="home" className="overflow-hidden">
      <Navbar />

      <section className="mx-auto grid max-w-[1400px] gap-10 border-b-2 border-on-surface px-4 py-12 md:grid-cols-2 md:items-center md:gap-12 md:px-16 md:py-20">
        <div className="order-2 space-y-6 md:order-1 md:max-w-xl">
          <div className="inline-flex border border-on-surface bg-primary px-3 py-1 font-mono text-[12px] uppercase tracking-[0.2em] text-on-primary">
            Established MMXXIV
          </div>
          <div className="space-y-2">
            <h1 className="max-w-sm text-[clamp(3rem,8vw,5.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.05em] text-on-surface">
              Craft.
              <br />
              Culture.
              <br />
              <span className="text-[rgb(var(--color-outline))]">
                Community.
              </span>
            </h1>
          </div>
          <p className="max-w-md text-[18px] leading-[1.65] text-on-surface-variant md:text-[16px]">
            More than a cut. We are a sanctuary for the modern individual. A
            space where craft meets character, and every seat tells a story of
            the neighborhood.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {homeButtons.map((button) => (
              <Button
                key={button.label}
                href={button.href}
                variant={button.variant}
                className="sm:w-auto"
              >
                {button.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="order-1 relative aspect-[4/5] overflow-hidden border-2 border-on-surface bg-surface-container-highest md:order-2 md:max-w-[580px] md:justify-self-end">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaOOaUE_MRExcV_wNWposr6auEHstCiybYKIxqKcdfPS9cWmv5e72XdWKocAapMSc-NB9gCVfAWos4o0pDUrj3yJiRsOGL29vCCXbZ7i_fol3_tXLm42HsmWhs1WszcDAEJfXJan69snaK-Ywy3ckHuafYmmq5kp3-CvOgkMJ_nQeZKMufO4BMiMwglQKHRRBMJhpw28kfpUtuxsgMIRasWmWCshu5T7XWtyJdCSl-egikDoSTxLbtZw5y4-UMCspQAlBiRoye3OaO"
            alt="A high-contrast black and white cinematic photograph of a master barber working on a client's beard in a vintage shop."
            fill
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover grayscale contrast-125 brightness-75"
          />
          <div className="absolute bottom-4 right-4 max-w-[220px] border-2 border-on-surface bg-background p-3">
            <p className="font-mono text-[11px] uppercase leading-[1.35] tracking-[0.12em]">
              "The craft is in the details. The culture is in the conversation."
            </p>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="mx-auto max-w-[1400px] border-b-2 border-on-surface px-4 py-12 md:px-16 md:py-20"
      >
        <div className="mb-8 flex items-end justify-between gap-6">
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-bold uppercase tracking-[-0.03em]">
            The Vibe
          </h2>
          <span className="hidden border-b border-on-surface font-mono text-[12px] uppercase tracking-[0.2em] text-on-surface-variant md:block">
            Atmosphere &amp; Rituals
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
          <div className="relative aspect-[16/9] overflow-hidden border-2 border-on-surface md:col-span-8">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbqPfPT-_OVJ8QjaQDL8-haXWB0oKcE_b4kdcWS9O2xaK61qbkf9lZVrDWPT4C5Xmmuqeiw5H7Ex0yP-FVVUtWOWxIKlWwExR_xRAkV_9F-sd-YU3lr5Lwv52rneegdcJzCHpHlK37ODGPvNFs84KHMpTVn1ooDaStshiWLymxWooeId-dlIACT0tILv9Nl7szFppxSgSBKglOrW_5PGEPtxzHh58Yr0akD7hagivtKfPt_E0EJUCUNV_AZvEE3ACe-fDrvUowTCi1"
              alt="A wide angle, moody interior shot of a modern brutalist barbershop with industrial lighting and leather chairs."
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover grayscale contrast-125 brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/65 to-transparent" />
            <div className="absolute bottom-4 left-4 max-w-sm text-background">
              <h3 className="text-2xl font-bold uppercase tracking-[-0.03em]">
                The Social Hub
              </h3>
              <p className="mt-2 max-w-md text-[15px] leading-[1.55] text-background/90">
                From vinyl records to the morning press, the shop is a space to
                unplug and reconnect.
              </p>
            </div>
          </div>

          <div className="flex min-h-[280px] flex-col justify-between border-2 border-on-surface bg-surface-container-low p-6 md:col-span-4">
            <div className="h-10 w-10 border-2 border-on-surface">
              <div className="mx-auto h-full w-[2px] bg-on-surface" />
            </div>
            <div className="space-y-4">
              <h3 className="max-w-[14ch] text-2xl font-bold uppercase tracking-[-0.03em]">
                Cold Brew &amp; Conversation
              </h3>
              <p className="text-[16px] leading-[1.6] text-on-surface-variant">
                Complimentary local roast with every cut. Stay a while.
              </p>
            </div>
            <Button
              href="#booking"
              variant="secondary"
              className="w-fit border-none px-0 py-0"
            >
              View Rituals
            </Button>
          </div>

          <div className="border-2 border-on-surface bg-on-surface p-6 text-background md:col-span-4">
            <div className="space-y-4">
              <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-background/60">
                Community Focus
              </div>
              <h3 className="max-w-[12ch] text-2xl font-bold uppercase tracking-[-0.03em]">
                Local Artist Rotation
              </h3>
              <p className="max-w-md text-[16px] leading-[1.6] text-background/80">
                We turn our walls into a gallery for the neighborhood's finest
                talent. Every month, a new perspective.
              </p>
            </div>
          </div>

          <div className="relative aspect-[21/9] overflow-hidden border-2 border-on-surface md:col-span-8">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7oVigmwZkML84wyBg7-xfxHqAWpaUrpEw8nfiZFGq25umvev602wHUt9tZAbISkEFN8VsaxEFatM4m3vYeXyIZ--6sBF66QVdrbct62Bugruz--hJnZUycjrWOP_9RfZ_TDE1nfgiRLmbbSqDCtJwo6vDjFjfusX1IsBO-y2c93WUrcCntDpCTDiJoJm_Khx8vEeNjBztk1OUL73cHkonqRXnh5Qv4vUZNsZiNrgxKQ-qpY2l5itkAyCGaZrj6Zof79cxhfOXQgo0"
              alt="A close-up shot of vintage high-carbon steel barber shears resting on a weathered leather roll in black and white."
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover grayscale brightness-90 contrast-125"
            />
          </div>
        </div>
      </section>

      <section
        id="crew"
        className="mx-auto max-w-[1400px] px-4 py-12 md:px-16 md:py-20"
      >
        <div className="mb-8 text-center">
          <h2 className="text-[clamp(2rem,4vw,2.75rem)] font-bold uppercase tracking-[-0.03em]">
            The Crew
          </h2>
          <p className="mt-2 text-[16px] text-on-surface-variant">
            Masters of the blade, keepers of the culture.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {crew.map((member) => (
            <article key={member.name} className="group">
              <div className="relative aspect-square overflow-hidden border-2 border-on-surface bg-surface-container-highest">
                <Image
                  src={member.src}
                  alt={member.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover grayscale transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-on-surface/10" />
              </div>

              <div className="mt-4 flex items-start justify-between gap-4 border-b border-on-surface/20 pb-3">
                <div>
                  <h3 className="text-2xl font-bold uppercase tracking-[-0.03em]">
                    {member.name}
                  </h3>
                  <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                    {member.role}
                  </p>
                </div>
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                  {member.years}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="#booking" variant="secondary" className="px-8">
            Meet the Whole Crew
          </Button>
        </div>
      </section>

      <section
        id="booking"
        className="border-y-2 border-on-surface bg-on-surface text-background"
      >
        <div className="mx-auto flex max-w-[1400px] flex-col items-center px-4 py-16 text-center md:px-16 md:py-24">
          <h2 className="max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.05em]">
            Ready for the Chair?
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.65] text-background/80 md:text-[18px]">
            Our books fill up fast. We recommend booking at least 48 hours in
            advance to secure your preferred time and barber. Walk-ins are
            welcome but subject to the social flow of the day.
          </p>
          <Button
            href="#home"
            variant="light"
            className="mt-10 px-10 py-4 text-[13px]"
          >
            Book Your Appointment Now
          </Button>

          <div className="mt-12 grid w-full max-w-4xl grid-cols-2 gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-background/55 md:grid-cols-4 md:gap-6">
            {[
              "No Judgement",
              "Good Vibes",
              "Precision Cuts",
              "Community First",
            ].map((item, index) => (
              <div
                key={item}
                className={`${index < 3 ? "border-r border-background/20 pr-4 md:pr-6" : ""} py-2`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
