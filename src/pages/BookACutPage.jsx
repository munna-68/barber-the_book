import Button from "../components/Button";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const timeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
];

const services = [
  {
    name: "The Classic Cut",
    price: "$45.00",
    description:
      "Precision haircut, straight razor neck shave, and hot towel finish. The bedrock of our craft.",
    selected: true,
  },
  {
    name: "Razor Beard Trim",
    price: "$35.00",
    description:
      "Sculpting, line-up with a straight razor, and premium oil application.",
  },
  {
    name: "The Full Works",
    price: "$75.00",
    description:
      "The Classic Cut plus the Razor Beard Trim. Our ultimate grooming experience.",
  },
];

const barbers = [
  {
    name: 'Elias "Razor" Vance',
    role: "Master Barber",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvZxAnvzx5Yfl8qKFqCLGPUoS0rzwW6bcy9N6dXlK_opvFc0Gp0QdTxhZaVdj_in8_Aq-prKgMq4hCs4WA3KwIpR0jJijNCLRf4wX0gUaEgjKlaHUt5W5d8gJ7mimDPp9x-j9Ba4_bUz4EDBqTKulXpLI5OreSEqIEthvRFztf3dZhm_Z83xuqoKRd8Atw1LC9OkbOmFNWkzjC1qKhOf2oIF0YgZ5PUJPeMk4G7D3bU2lLAFwEDVT8zL1T_s9iA34bKCWi8NuNAZyg",
    selected: false,
  },
  {
    name: "Marcus Reed",
    role: "Senior Stylist",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiublYHT097Jqll2TBXrOV44hcXzoSijpAeqlOguyEJN-r9uoIyMjq6ouVBuZV47x0Vriz3YVOUZ5AOWnVJU4iVk3NDOwwUxjbjiSlOC7TlJftdy5WNBUubb1xcWg0vSUJxci613TJhY_JerpCseccuitatjOGMyPoHJGDAu1avTzsDBfcnvfa69zbaRUJIxySGN01IPinrocnSVFatIAxjBiA8DL8xX8ZK9akZDna8gRQunzO9xnfmlAZBw91-k697LlXiWGIuPXW",
    selected: true,
  },
  {
    name: "Julian Kane",
    role: "The Craftsman",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqy4FN05CJ3--t1AqNzIkqeBayA4-uLhGVmwqRO27iO3mndS7cf4u7fr0ERGWoKSf87lfJVdxDfQBKGcsI89gqsZ1Yuqg49rnNuzz_lfno5j_5KltHsnzQIgMB0FX04rfrCLeiIkyqEeC-DRwyztbBHn3Yu1T_W_KZ5Dn-3yriCZ-KdvbjfQ4S-80_vqHf4hodRC0FEw35nAF24f1VXtLYEpm0W6qPM3TdIQRR7f_-CLWcM4bec4ijDFiitrjesHWaJGMLpNIJjxhi",
    selected: false,
  },
];

export default function BookACutPage() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <section className="mx-auto flex max-w-[1400px] flex-col px-4 py-12 md:px-16 md:py-16">
        <header className="mb-10 flex flex-col justify-between gap-4 border-b-2 border-on-surface pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <span className="block font-mono text-[12px] uppercase tracking-[0.2em] text-on-surface-variant">
              Appointment Booking
            </span>
            <h1 className="text-[clamp(3rem,8vw,5.5rem)] font-extrabold uppercase italic leading-[0.92] tracking-[-0.05em]">
              Secure Your Chair
            </h1>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <div className="flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center border-2 border-on-surface bg-primary text-background">
                01
              </div>
              <span className="mt-1">Service</span>
            </div>
            <div className="h-0.5 w-8 bg-on-surface/20" />
            <div className="flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center border-2 border-on-surface">
                02
              </div>
              <span className="mt-1">Barber</span>
            </div>
            <div className="h-0.5 w-8 bg-on-surface/20" />
            <div className="flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center border-2 border-on-surface">
                03
              </div>
              <span className="mt-1">Time</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section className="border-2 border-on-surface bg-surface p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold uppercase tracking-[-0.03em]">
                  01. Select Service
                </h2>
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-secondary">
                  Check
                </span>
              </div>
              <div className="space-y-4">
                {services.map((service) => (
                  <button
                    key={service.name}
                    type="button"
                    className={`group w-full border-b border-dashed border-on-surface pb-4 text-left transition-colors hover:bg-surface-container-high px-2 -mx-2 ${service.selected ? "bg-surface-container-high" : ""}`}
                  >
                    <div className="flex items-end justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline">
                          <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] font-bold uppercase tracking-[-0.03em]">
                            {service.name}
                          </h3>
                          <div className="mx-4 flex-1 border-b-2 border-dotted border-on-surface opacity-40" />
                          <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                            {service.price}
                          </span>
                        </div>
                        <p className="mt-1 max-w-2xl text-[15px] leading-[1.6] text-on-surface-variant">
                          {service.description}
                        </p>
                      </div>
                      <div className="ml-4 flex h-6 w-6 items-center justify-center border-2 border-on-surface">
                        {service.selected ? (
                          <div className="h-3 w-3 bg-on-surface" />
                        ) : null}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="border-2 border-on-surface bg-surface p-6 md:p-8">
              <h2 className="mb-6 text-2xl font-bold uppercase tracking-[-0.03em]">
                02. Select Barber
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {barbers.map((barber) => (
                  <button
                    key={barber.name}
                    type="button"
                    className={`text-left ${barber.selected ? "border-2 border-on-surface bg-primary p-1 text-background" : ""}`}
                  >
                    <div className="relative mb-3 aspect-[3/4] overflow-hidden border-2 border-on-surface">
                      <img
                        src={barber.src}
                        alt={barber.name}
                        className={`h-full w-full object-cover grayscale transition-transform duration-500 ${barber.selected ? "scale-[1.03]" : ""}`}
                      />
                    </div>
                    <h3 className="text-center text-[16px] font-bold uppercase tracking-[-0.03em]">
                      {barber.name}
                    </h3>
                    <p
                      className={`text-center font-mono text-[10px] uppercase tracking-[0.18em] ${barber.selected ? "text-background/70" : "text-on-surface-variant"}`}
                    >
                      {barber.role}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            <section className="border-2 border-on-surface bg-surface p-6 md:p-8">
              <h2 className="mb-6 text-2xl font-bold uppercase tracking-[-0.03em]">
                03. Select Time
              </h2>
              <div className="flex flex-col gap-8 md:flex-row">
                <div className="flex-1">
                  <div className="mb-4 flex items-center justify-between">
                    <button
                      type="button"
                      className="border border-on-surface px-2 py-1 text-[12px] uppercase"
                    >
                      Prev
                    </button>
                    <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                      October 2024
                    </span>
                    <button
                      type="button"
                      className="border border-on-surface px-2 py-1 text-[12px] uppercase"
                    >
                      Next
                    </button>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] uppercase text-on-surface-variant">
                    {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                      <div key={day} className="py-1">
                        {day}
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[14px]">
                    {[
                      "29",
                      "30",
                      "1",
                      "2",
                      "3",
                      "4",
                      "5",
                      "6",
                      "7",
                      "8",
                      "9",
                      "10",
                      "11",
                      "12",
                      "13",
                      "14",
                      "15",
                      "16",
                      "17",
                      "18",
                      "19",
                      "20",
                      "21",
                      "22",
                      "23",
                      "24",
                      "25",
                      "26",
                      "27",
                      "28",
                      "29",
                      "30",
                      "31",
                      "1",
                      "2",
                    ].map((date, index) => (
                      <button
                        key={`${date}-${index}`}
                        type="button"
                        className={`border border-transparent p-2 font-mono text-[12px] uppercase tracking-[0.18em] ${date === "9" ? "bg-primary text-background" : "hover:bg-surface-container-high"}`}
                      >
                        {date}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="w-full md:w-64 md:border-l-2 md:border-on-surface md:pl-6">
                  <span className="mb-4 block font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                    Available Times
                  </span>
                  <div className="grid max-h-64 grid-cols-2 gap-2 overflow-y-auto pr-2">
                    {timeSlots.map((time, index) => (
                      <button
                        key={time}
                        type="button"
                        className={`border border-on-surface py-2 font-mono text-[12px] uppercase tracking-[0.18em] ${index === 2 ? "bg-primary text-background" : index === 4 ? "cursor-not-allowed opacity-30" : "hover:bg-primary hover:text-background"}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="border-2 border-on-surface bg-primary p-6 text-background md:p-8">
              <h2 className="mb-6 border-b border-dashed border-background/60 pb-4 text-2xl font-bold uppercase tracking-[-0.03em]">
                Your Chair
              </h2>

              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                      Service
                    </span>
                    <span className="block text-[16px] font-bold uppercase tracking-[-0.03em]">
                      The Classic Cut
                    </span>
                  </div>
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                    $45.00
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                      Barber
                    </span>
                    <span className="block text-[16px] font-bold uppercase tracking-[-0.03em]">
                      Marcus Reed
                    </span>
                  </div>
                  <div className="h-8 w-8 border border-background p-0.5">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5zkmlXARIcyxbnHFztKtaWScB37Q0jUp0adVos2Wx_3bqzN6pmymYmergZ-lcsNwW6o_lhypCBTQhzQrJI9Cx5C9iXTEAseZky1WEKTR-9Zr2jINtzGW0R49i7HNVDjm9R20gAD5q1YJQie_ze2zYQRSl3dRHUxCcFvDMLsLXs23vU7oFPCQm8ppH6f6QHrRuUcl4wJiL-azBczsgNRuwonpUrFhZO_yCsSn1pFk7OXcfJFZlklbnx3Ccj0gLF4quuAKFE6FVWETv"
                      alt="Marcus Reed thumbnail"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                      Appointment
                    </span>
                    <span className="block text-[16px] font-bold uppercase tracking-[-0.03em]">
                      Wed, Oct 09
                    </span>
                    <span className="block font-mono text-[12px] uppercase tracking-[0.18em]">
                      10:00 AM
                    </span>
                  </div>
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                    Date
                  </span>
                </div>

                <div className="flex items-baseline justify-between border-t border-dashed border-background/60 pt-6">
                  <span className="text-2xl font-bold uppercase tracking-[-0.03em]">
                    Total
                  </span>
                  <span className="text-[clamp(2rem,4vw,2.75rem)] font-bold uppercase tracking-[-0.04em]">
                    $45.00
                  </span>
                </div>

                <Button
                  to="/book-a-cut"
                  variant="light"
                  className="w-full px-4 py-4 text-[13px]"
                >
                  Confirm Booking
                </Button>

                <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                  By confirming, you agree to our 24h cancellation policy.
                </p>
              </div>
            </div>

            <div className="mt-8 hidden border-2 border-on-surface bg-surface-container-low p-6 lg:block">
              <h3 className="mb-2 font-mono text-[12px] uppercase tracking-[0.18em]">
                Location
              </h3>
              <p className="text-[14px] font-bold uppercase italic">
                224 Industrial Ave, Downtown
              </p>
              <div className="mt-4 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.18em]">
                <span>555-0192-TOOL</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
