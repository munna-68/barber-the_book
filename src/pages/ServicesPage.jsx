import { useRef } from "react";
import Button from "../components/Button";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useRevealAnimations } from "../hooks/useRevealAnimations";

const services = [
  {
    name: "The Standard Cut",
    price: "$35",
    description:
      "A classic precision haircut. Includes consultation, neck shave, and hot towel finish. 30-45 minutes of dedicated craft.",
    tags: ["30 Min", "Most Popular"],
  },
  {
    name: "The Beard Trim",
    price: "$20",
    description:
      "Sculpting and lining. We use traditional straight razors to define the edges and oils to condition the weight.",
    tags: ["20 Min"],
  },
  {
    name: "The Full Treatment",
    price: "$60",
    description:
      "The works. A standard cut paired with a signature hot towel shave. For the man who values the ritual as much as the result.",
    tags: ["75 Min", "Ritual"],
  },
  {
    name: "The Community Cut",
    price: "$25",
    description:
      "Our way of giving back. Discounted rate for locals and students. Proof of residency or ID required. No compromise on quality.",
    tags: ["30 Min", "Local Only"],
  },
];

const finishings = [
  {
    name: "Neck Clean",
    price: "$10",
    description: "Quick tidy-up between appointments. Keeps you sharp.",
  },
  {
    name: "Hot Towel",
    price: "$5",
    description: "A single-session steam and essential oil wrap.",
  },
  {
    name: "Straight Razor",
    price: "$15",
    description: "Full traditional shave with artisanal lather.",
  },
];

function DottedLeader() {
  return (
    <div className="mx-3 mb-1 flex-1 border-b-2 border-dotted border-on-surface" />
  );
}

export default function ServicesPage() {
  const pageRef = useRef(null);
  useRevealAnimations(pageRef);

  return (
    <main ref={pageRef} className="overflow-hidden">
      <Navbar />
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-16 md:py-16">
        <header className="grid grid-cols-1 items-end gap-6 border-b-2 border-on-surface pb-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="text-reveal-wrap">
              <span
                className="mb-2 block font-mono text-[12px] uppercase tracking-[0.2em] text-on-surface-variant"
                data-reveal-text
              >
                Our Craft
              </span>
            </div>
            <div className="text-reveal-wrap">
              <h1
                className="text-[clamp(3rem,8vw,5.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.05em]"
                data-reveal-text
              >
                Honest Services
                <br />
                No Frills.
              </h1>
            </div>
            <div className="text-reveal-wrap">
              <p
                className="mt-4 max-w-2xl text-[18px] leading-[1.65] text-on-surface-variant md:text-[16px]"
                data-reveal-text
              >
                We strip away the luxury fluff to focus on what matters: the
                technique, the tool, and the person in the chair. Hand-tooled
                precision for the modern individual.
              </p>
            </div>
          </div>
          <div className="md:col-span-4">
            <div className="relative h-72 overflow-hidden border-2 border-on-surface grayscale md:h-80">
              <div className="image-reveal-mask w-full h-full" data-reveal-image-mask>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_kG_lSnKw9bbgqKl5j30q570BGHZsnL6sZ3YPrK199xMiAK0ttFOVpVpx3l1H4x2y1JmlJB7N7D8auhBKbTQuRGdEPM2DtEo6Qx5Hv7VAzq6aMBCMdVCEKJIo_fqJ3f4fZngJk5PhfE99UJ2y7qyuN9Q8wvyoPMe4cr2DTkOynmGWa7meW59T1119AQJeyOldbPx7Lk-f33CTbrHEXTgiee6iNZj4VJLiEa4eajrtIqTgHwibmQ1feE49_fqefqjVYv4xv2TIN9vV"
                  alt="Close-up black and white photograph of barber hands using shears."
                  className="h-full w-full object-cover brightness-75 contrast-125"
                  data-reveal-image
                />
              </div>
            </div>
          </div>
        </header>

        <section className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
          <div className="space-y-10 md:col-span-7" data-reveal-stagger>
            {services.map((service) => (
              <article
                key={service.name}
                className="border-t-2 border-on-surface pt-4"
                data-reveal-item
              >
                <div className="flex items-baseline">
                  <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold uppercase tracking-[-0.03em]">
                    {service.name}
                  </h2>
                  <DottedLeader />
                  <span className="font-mono text-[24px] uppercase leading-none">
                    {service.price}
                  </span>
                </div>
                <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-on-surface-variant">
                  {service.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 font-mono text-[12px] uppercase tracking-[0.18em]">
                  {service.tags.map((tag, index) => (
                    <span
                      key={tag}
                      className={
                        index === 0
                          ? "bg-on-surface px-2 py-1 text-background"
                          : "border border-on-surface px-2 py-1"
                      }
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-6 md:col-span-5">
            <aside className="border-2 border-on-surface bg-secondary-container p-6">
              <div className="text-reveal-wrap">
                <h2
                  className="mb-3 text-[clamp(1.5rem,2.5vw,2rem)] font-bold uppercase tracking-[-0.03em]"
                  data-reveal-text
                >
                  The Ethos
                </h2>
              </div>
              <p className="text-[16px] leading-[1.6] text-on-surface-variant">
                We don't do "styling." We do cuts that grow out well and look
                better as they age. Every service is a commitment to the
                neighborhood.
              </p>
              <hr className="my-6 border-on-surface" />
              <ul className="space-y-2 font-mono text-[12px] uppercase tracking-[0.18em]">
                <li>No Appointment Necessary</li>
                <li>Cash Preferred</li>
                <li>Coffee Always On</li>
              </ul>
            </aside>

            <div className="relative min-h-[320px] overflow-hidden border-2 border-on-surface grayscale">
              <div className="image-reveal-mask w-full h-full" data-reveal-image-mask>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCArKBngRlZ5qdyWCFczo4dA_9XaFwoNBekYAwY3ADVSS-demE3PcYGXjTdDUuD8GvVGglWXdOb1Dk3FhxaZUg-G88hwB2AOeLvCwkhTBT8JgciSHqdhDH5KRVdtb2Q8jWkPLUZoqvdTg0CTQ8u3A_d3AnaoadO46Vx9-l__vu4_y9cX0wRUlvvOP2M_PsGIDNrp81T4PhQCo5ZmsfF9oX6Jrp4cCAX4Zl8yoxEDR5QY7ngsDpgD7Ie1aCYZHiNt2kxLyeZhzKzkQgY"
                  alt="Barbershop interior with vintage leather chairs and steel mirrors."
                  className="h-full w-full object-cover"
                  data-reveal-image
                />
              </div>
              <div className="absolute bottom-4 left-4 border border-on-surface bg-background px-4 py-2 font-mono text-[12px] uppercase tracking-[0.18em]">
                Est. 2012 / Downtown HQ
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 border-t-4 border-on-surface pt-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="text-reveal-wrap">
              <h2
                className="text-[clamp(2rem,4vw,2.75rem)] font-bold uppercase tracking-[-0.03em]"
                data-reveal-text
              >
                The Finishings
              </h2>
            </div>
            <div className="text-reveal-wrap">
              <p
                className="max-w-sm font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant"
                data-reveal-text
              >
                Minor adjustments for the discerning client. Honest pricing for
                honest work.
              </p>
            </div>
          </div>

          <div
            className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
            data-reveal-stagger
          >
            {finishings.map((item) => (
              <div
                key={item.name}
                className="border border-on-surface p-5 transition-colors hover:bg-on-surface hover:text-background"
                data-reveal-item
              >
                <div className="mb-3 flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-bold uppercase tracking-[-0.03em]">
                    {item.name}
                  </h3>
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                    {item.price}
                  </span>
                </div>
                <p className="text-[16px] leading-[1.6] text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 flex justify-center">
          <Button to="/book-a-cut" variant="primary" className="px-8 py-4">
            Book A Cut
          </Button>
        </div>
      </section>
      <Footer />
    </main>
  );
}
