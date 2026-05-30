import { useEffect, useMemo, useRef, useState } from "react";
import Button from "../components/Button";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useRevealAnimations } from "../hooks/useRevealAnimations";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const serviceCatalog = [
  {
    id: "classic-cut",
    name: "The Classic Cut",
    price: 45,
    duration: "45 min",
    description:
      "Precision haircut, straight razor neck shave, and hot towel finish. The bedrock of our craft.",
    chips: ["Signature", "Most Booked"],
  },
  {
    id: "beard-trim",
    name: "Razor Beard Trim",
    price: 35,
    duration: "30 min",
    description:
      "Sculpting, line-up with a straight razor, and premium oil application.",
    chips: ["Fast", "Detail Work"],
  },
  {
    id: "full-works",
    name: "The Full Works",
    price: 75,
    duration: "75 min",
    description:
      "The Classic Cut plus the Razor Beard Trim. Our ultimate grooming experience.",
    chips: ["Premium", "Best Value"],
  },
];

const barberRoster = [
  {
    id: "marcus-reed",
    name: "Marcus Reed",
    role: "Senior Stylist",
    specialty: "Clean fades and balanced shape-ups.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCiublYHT097Jqll2TBXrOV44hcXzoSijpAeqlOguyEJN-r9uoIyMjq6ouVBuZV47x0Vriz3YVOUZ5AOWnVJU4iVk3NDOwwUxjbjiSlOC7TlJftdy5WNBUubb1xcWg0vSUJxci613TJhY_JerpCseccuitatjOGMyPoHJGDAu1avTzsDBfcnvfa69zbaRUJIxySGN01IPinrocnSVFatIAxjBiA8DL8xX8ZK9akZDna8gRQunzO9xnfmlAZBw91-k697LlXiWGIuPXW",
    nextOpening: "Today 11:30",
    blockedTimes: ["01:00 PM", "03:30 PM"],
  },
  {
    id: "elias-vance",
    name: 'Elias "Razor" Vance',
    role: "Master Barber",
    specialty: "Precision work and beard architecture.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvZxAnvzx5Yfl8qKFqCLGPUoS0rzwW6bcy9N6dXlK_opvFc0Gp0QdTxhZaVdj_in8_Aq-prKgMq4hCs4WA3KwIpR0jJijNCLRf4wX0gUaEgjKlaHUt5W5d8gJ7mimDPp9x-j9Ba4_bUz4EDBqTKulXpLI5OreSEqIEthvRFztf3dZhm_Z83xuqoKRd8Atw1LC9OkbOmFNWkzjC1qKhOf2oIF0YgZ5PUJPeMk4G7D3bU2lLAFwEDVT8zL1T_s9iA34bKCWi8NuNAZyg",
    nextOpening: "Today 1:00",
    blockedTimes: ["09:00 AM", "11:00 AM", "04:00 PM"],
  },
  {
    id: "julian-kane",
    name: "Julian Kane",
    role: "The Craftsman",
    specialty: "Classic silhouettes and long-form consultation.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqy4FN05CJ3--t1AqNzIkqeBayA4-uLhGVmwqRO27iO3mndS7cf4u7fr0ERGWoKSf87lfJVdxDfQBKGcsI89gqsZ1Yuqg49rnNuzz_lfno5j_5KltHsnzQIgMB0FX04rfrCLeiIkyqEeC-DRwyztbBHn3Yu1T_W_KZ5Dn-3yriCZ-KdvbjfQ4S-80_vqHf4hodRC0FEw35nAF24f1VXtLYEpm0W6qPM3TdIQRR7f_-CLWcM4bec4ijDFiitrjesHWaJGMLpNIJjxhi",
    nextOpening: "Tomorrow 9:30",
    blockedTimes: ["10:30 AM", "02:30 PM"],
  },
];

const addOns = [
  {
    id: "hot-towel",
    name: "Hot Towel Finish",
    price: 8,
    description: "Steam, towel, and a reset for the neck and face.",
  },
  {
    id: "beard-line",
    name: "Beard Line Detail",
    price: 12,
    description: "Sharper beard edges with straight-razor refinement.",
  },
  {
    id: "scalp-massage",
    name: "Scalp Massage",
    price: 14,
    description: "Five minutes of pressure release before the finish.",
  },
];

const timeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
];

function buildBookingDays(count = 12) {
  const now = new Date();
  const days = [];

  for (let offset = 1; offset <= count; offset += 1) {
    const date = new Date(now);
    date.setDate(now.getDate() + offset);

    days.push({
      key: date.toISOString().slice(0, 10),
      label: date.toLocaleDateString("en-US", { weekday: "short" }),
      day: date.getDate(),
      month: date.toLocaleDateString("en-US", { month: "short" }),
      isClosed: date.getDay() === 0,
    });
  }

  return days;
}

function formatBookingDate(key) {
  if (!key) {
    return "Pick a date";
  }

  const date = new Date(`${key}T12:00:00`);

  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
  });
}

function makeBookingCode() {
  return `BK-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export default function BookACutPage() {
  const pageRef = useRef(null);
  useRevealAnimations(pageRef);

  const bookingDays = useMemo(() => buildBookingDays(), []);
  const [selectedServiceId, setSelectedServiceId] = useState(
    serviceCatalog[0].id,
  );
  const [selectedBarberId, setSelectedBarberId] = useState(barberRoster[1].id);
  const [selectedDateKey, setSelectedDateKey] = useState(bookingDays[0].key);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedAddOnIds, setSelectedAddOnIds] = useState([]);
  const [customer, setCustomer] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [bookingCode, setBookingCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const selectedService =
    serviceCatalog.find((service) => service.id === selectedServiceId) ??
    serviceCatalog[0];
  const selectedBarber =
    barberRoster.find((barber) => barber.id === selectedBarberId) ??
    barberRoster[1];
  const selectedDay =
    bookingDays.find((day) => day.key === selectedDateKey) ?? bookingDays[0];

  const availableTimes = useMemo(() => {
    const serviceCutoffIndex = {
      "classic-cut": 15,
      "beard-trim": 17,
      "full-works": 13,
    }[selectedService.id];

    return timeSlots
      .map((slot, index) => {
        const blockedByBarber = selectedBarber.blockedTimes.includes(slot);
        const blockedByService = index > serviceCutoffIndex;
        const lateSlot = index >= 12 && !blockedByBarber && !blockedByService;

        return {
          label: slot,
          unavailable: blockedByBarber || blockedByService,
          note: blockedByBarber
            ? "Booked"
            : blockedByService
              ? "Unavailable"
              : lateSlot
                ? "Late"
                : "Open",
        };
      })
      .filter(Boolean);
  }, [selectedBarber.blockedTimes, selectedService.id]);

  useEffect(() => {
    if (selectedDay?.isClosed) {
      const firstOpenDay = bookingDays.find((day) => !day.isClosed);

      if (firstOpenDay && firstOpenDay.key !== selectedDateKey) {
        setSelectedDateKey(firstOpenDay.key);
      }
    }
  }, [bookingDays, selectedDateKey, selectedDay]);

  useEffect(() => {
    if (availableTimes.length === 0) {
      setSelectedTime("");
      return;
    }

    const isTimeAvailable = availableTimes.some(
      (slot) => slot.label === selectedTime && !slot.unavailable,
    );

    if (!isTimeAvailable) {
      const firstOpenSlot = availableTimes.find((slot) => !slot.unavailable);
      setSelectedTime(firstOpenSlot?.label ?? "");
    }
  }, [availableTimes, selectedTime]);

  const selectedAddOns = addOns.filter((addon) =>
    selectedAddOnIds.includes(addon.id),
  );

  const totalPrice =
    selectedService.price +
    selectedAddOns.reduce((sum, addon) => sum + addon.price, 0);
  const totalDuration =
    selectedService.duration +
    (selectedAddOns.length > 0 ? ` + ${selectedAddOns.length} add-on` : "");

  const contactReady =
    customer.firstName.trim() &&
    customer.lastName.trim() &&
    customer.email.trim() &&
    customer.phone.trim();

  const canConfirm =
    selectedService &&
    selectedBarber &&
    selectedDateKey &&
    selectedTime &&
    contactReady;

  function resetConfirmation() {
    setBookingCode("");
    setErrorMessage("");
  }

  function selectService(id) {
    setSelectedServiceId(id);
    resetConfirmation();
  }

  function selectBarber(id) {
    setSelectedBarberId(id);
    resetConfirmation();
  }

  function selectDate(key) {
    setSelectedDateKey(key);
    resetConfirmation();
  }

  function selectTime(time) {
    setSelectedTime(time);
    resetConfirmation();
  }

  function toggleAddOn(id) {
    setSelectedAddOnIds((current) =>
      current.includes(id)
        ? current.filter((addonId) => addonId !== id)
        : [...current, id],
    );
    resetConfirmation();
  }

  function updateCustomer(field, value) {
    setCustomer((current) => ({ ...current, [field]: value }));
    resetConfirmation();
  }

  function handleConfirm(event) {
    event.preventDefault();

    if (!canConfirm) {
      setErrorMessage(
        "Complete your contact details and select a time to lock the chair.",
      );
      return;
    }

    setErrorMessage("");
    setBookingCode(makeBookingCode());
  }

  const stepState = [
    { label: "Service", complete: Boolean(selectedServiceId) },
    { label: "Barber", complete: Boolean(selectedBarberId) },
    { label: "Date", complete: Boolean(selectedDateKey) },
    { label: "Time", complete: Boolean(selectedTime) },
    { label: "Details", complete: Boolean(contactReady) },
  ];

  return (
    <main ref={pageRef} className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-8%] top-[-10%] h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute right-[-5%] top-[12%] h-80 w-80 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute inset-x-0 top-[22rem] h-[1px] bg-on-surface/10" />
      </div>

      <Navbar />

      <section className="mx-auto max-w-[1400px] px-4 py-12 md:px-16 md:py-16">
        <header className="grid gap-8 border-b-2 border-on-surface pb-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <div className="text-reveal-wrap">
              <span
                className="inline-flex border border-on-surface bg-primary px-3 py-1 font-mono text-[12px] uppercase tracking-[0.2em] text-on-primary"
                data-reveal-text
              >
                Appointment Booking
              </span>
            </div>
            <div className="space-y-3">
              <div className="text-reveal-wrap">
                <h1
                  className="max-w-3xl text-[clamp(3rem,8vw,6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.06em]"
                  data-reveal-text
                >
                  Secure Your Chair
                </h1>
              </div>
              <div className="text-reveal-wrap">
                <p
                  className="max-w-2xl text-[17px] leading-[1.7] text-on-surface-variant md:text-[16px]"
                  data-reveal-text
                >
                  Choose the service, pick the barber, lock the slot, and add
                  any finishing touches. The summary updates live, so you always
                  know exactly what is being reserved.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="border-2 border-on-surface bg-surface p-4 shadow-[10px_10px_0_rgb(0_0_0_/_0.06)] md:p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                  Booking Flow
                </span>
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-secondary">
                  Live
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
                {stepState.map((step, index) => (
                  <div
                    key={step.label}
                    className={`border-2 px-3 py-2 transition-colors ${step.complete ? "border-on-surface bg-background text-on-surface" : "border-on-surface bg-surface text-on-surface"}`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">
                      0{index + 1}
                    </div>
                    <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.08em]">
                      {step.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>

        <form
          onSubmit={handleConfirm}
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-8">
            <section className="border-2 border-on-surface bg-surface p-6 md:p-8">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <div className="text-reveal-wrap">
                    <h2
                      className="text-2xl font-bold uppercase tracking-[-0.03em] md:text-[2rem]"
                      data-reveal-text
                    >
                      01. Select Service
                    </h2>
                  </div>
                  <p className="mt-1 max-w-2xl text-[15px] leading-[1.6] text-on-surface-variant">
                    Pick the cut or trim that sets the tone for the appointment.
                  </p>
                </div>
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-secondary">
                  Tap to lock
                </span>
              </div>

              <div className="space-y-4">
                {serviceCatalog.map((service) => {
                  const isSelected = service.id === selectedServiceId;

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => selectService(service.id)}
                      className={`group w-full border-2 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_rgb(0_0_0_/_0.08)] ${isSelected ? "border-on-surface bg-surface-container-low text-on-surface shadow-[8px_8px_0_rgb(0_0_0_/_0.12)]" : "border-on-surface bg-background hover:bg-surface-container-highest"}`}
                      aria-pressed={isSelected}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <h3 className="text-[clamp(1.3rem,2.5vw,2.1rem)] font-bold uppercase tracking-[-0.04em]">
                              {service.name}
                            </h3>
                            <span className="font-mono text-[12px] uppercase tracking-[0.18em] opacity-70">
                              {service.duration}
                            </span>
                            <div className="flex-1 border-b border-dotted border-current opacity-40" />
                            <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                              {currency.format(service.price)}
                            </span>
                          </div>
                          <p className="mt-3 max-w-2xl text-[15px] leading-[1.65] opacity-90">
                            {service.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                            {service.chips.map((chip) => (
                              <span
                                key={chip}
                                className={`border px-2 py-1 ${isSelected ? "border-background/40 bg-background/10" : "border-on-surface/30 bg-surface-container-low"}`}
                              >
                                {chip}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex h-8 w-8 items-center justify-center border-2 border-on-surface bg-background">
                          <div
                            className={`h-3.5 w-3.5 transition-transform ${isSelected ? "scale-100 bg-on-surface" : "scale-0 bg-on-surface"}`}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="border-2 border-on-surface bg-surface p-6 md:p-8">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <div className="text-reveal-wrap">
                    <h2
                      className="text-2xl font-bold uppercase tracking-[-0.03em] md:text-[2rem]"
                      data-reveal-text
                    >
                      02. Select Barber
                    </h2>
                  </div>
                  <p className="mt-1 max-w-2xl text-[15px] leading-[1.6] text-on-surface-variant">
                    Every chair has a voice. Choose the person whose style fits
                    the result you want.
                  </p>
                </div>
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-secondary">
                  Hover cards
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {barberRoster.map((barber) => {
                  const isSelected = barber.id === selectedBarberId;

                  return (
                    <button
                      key={barber.id}
                      type="button"
                      onClick={() => selectBarber(barber.id)}
                      className="group text-left transition-all duration-300 hover:-translate-y-1 text-on-surface"
                      aria-pressed={isSelected}
                    >
                      <div
                        className={`relative aspect-[3/4] overflow-hidden border-2 transition-shadow ${isSelected ? "border-on-surface shadow-[10px_10px_0_rgb(0_0_0_/_0.1)]" : "border-on-surface"}`}
                      >
                        <img
                          src={barber.image}
                          alt={barber.name}
                          className={`h-full w-full object-cover grayscale transition-transform duration-500 group-hover:scale-105 ${isSelected ? "scale-[1.04]" : ""}`}
                        />
                        <div
                          className={`absolute inset-0 bg-gradient-to-t ${isSelected ? "from-on-surface/70 via-on-surface/10 to-transparent" : "from-on-surface/55 via-on-surface/10 to-transparent"}`}
                        />
                        <div className="absolute left-3 top-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-background">
                          <span
                            className={`inline-block h-2 w-2 ${isSelected ? "bg-on-primary" : "bg-background"}`}
                          />
                          {isSelected ? "Selected" : barber.nextOpening}
                        </div>
                        <div className={`absolute inset-x-0 bottom-0 p-4 ${isSelected ? "bg-background text-on-surface" : "text-background"}`}>
                          <div className={`font-mono text-[10px] uppercase tracking-[0.18em] ${isSelected ? "text-on-surface-variant" : "text-background/80"}`}>
                            {barber.role}
                          </div>
                          <div className="mt-1 text-[1.35rem] font-bold uppercase tracking-[-0.04em]">
                            {barber.name}
                          </div>
                          <p className={`mt-2 text-[14px] leading-[1.5] ${isSelected ? "text-on-surface-variant" : "text-background/85"}`}>
                            {barber.specialty}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="border-2 border-on-surface bg-surface p-6 md:p-8">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <div className="text-reveal-wrap">
                    <h2
                      className="text-2xl font-bold uppercase tracking-[-0.03em] md:text-[2rem]"
                      data-reveal-text
                    >
                      03. Pick Date &amp; Time
                    </h2>
                  </div>
                  <p className="mt-1 max-w-2xl text-[15px] leading-[1.6] text-on-surface-variant">
                    Select an open day and a slot that works with the barber's
                    schedule and your chosen service duration.
                  </p>
                </div>
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-secondary">
                  Real availability
                </span>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
                <div className="border border-on-surface bg-background p-4 md:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                      {bookingDays[0].month} availability
                    </span>
                    <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-secondary">
                      {bookingDays.filter((day) => !day.isClosed).length} open
                      days
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-3">
                    {bookingDays.map((day) => {
                      const isSelected = day.key === selectedDateKey;

                      return (
                        <button
                          key={day.key}
                          type="button"
                          disabled={day.isClosed}
                          onClick={() => selectDate(day.key)}
                          className={`border-2 p-3 text-left transition-all duration-300 ${day.isClosed ? "cursor-not-allowed border-outline/30 bg-surface-container-low opacity-40" : isSelected ? "border-on-surface bg-background text-on-surface shadow-[6px_6px_0_rgb(0_0_0_/_0.1)]" : "border-on-surface bg-surface hover:-translate-y-0.5 hover:bg-surface-container-highest"}`}
                          aria-pressed={isSelected}
                        >
                          <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
                            {day.label}
                          </div>
                          <div className="mt-2 text-[1.55rem] font-bold uppercase leading-none tracking-[-0.05em]">
                            {day.day}
                          </div>
                          <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">
                            {day.isClosed ? "Closed" : "Open"}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border border-on-surface bg-background p-4 md:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                      Available Times
                    </span>
                    <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-secondary">
                      {formatBookingDate(selectedDateKey)}
                    </span>
                  </div>

                  <div className="grid max-h-[26rem] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 xl:grid-cols-2">
                    {availableTimes.map((slot) => {
                      const isSelected = slot.label === selectedTime;

                      return (
                        <button
                          key={slot.label}
                          type="button"
                          disabled={slot.unavailable}
                          onClick={() => selectTime(slot.label)}
                          className={`border-2 px-3 py-3 text-left font-mono text-[12px] uppercase tracking-[0.18em] transition-all duration-300 ${slot.unavailable ? "cursor-not-allowed border-outline/30 bg-surface-container-low opacity-40" : isSelected ? "border-on-surface bg-background text-on-surface shadow-[6px_6px_0_rgb(0_0_0_/_0.1)]" : "border-on-surface bg-surface hover:-translate-y-0.5 hover:bg-surface-container-highest"}`}
                          aria-pressed={isSelected}
                        >
                          <span className="block text-[13px] leading-none">
                            {slot.label}
                          </span>
                          <span className="mt-2 block text-[10px] tracking-[0.2em] opacity-70">
                            {slot.note}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            <section className="border-2 border-on-surface bg-surface p-6 md:p-8">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <div className="text-reveal-wrap">
                    <h2
                      className="text-2xl font-bold uppercase tracking-[-0.03em] md:text-[2rem]"
                      data-reveal-text
                    >
                      04. Add Finishing Touches
                    </h2>
                  </div>
                  <p className="mt-1 max-w-2xl text-[15px] leading-[1.6] text-on-surface-variant">
                    Optional extras that make the session feel complete.
                  </p>
                </div>
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-secondary">
                  Optional
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {addOns.map((addon) => {
                  const isSelected = selectedAddOnIds.includes(addon.id);

                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon.id)}
                      className={`group border-2 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_rgb(0_0_0_/_0.08)] ${isSelected ? "border-on-surface bg-surface-container-low text-on-surface" : "border-on-surface bg-background hover:bg-surface-container-highest"}`}
                      aria-pressed={isSelected}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-[1.25rem] font-bold uppercase tracking-[-0.04em]">
                            {addon.name}
                          </h3>
                          <p className="mt-2 text-[15px] leading-[1.6] opacity-85">
                            {addon.description}
                          </p>
                        </div>
                        <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                          +{currency.format(addon.price)}
                        </span>
                      </div>
                      <div className="mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                        <span>{isSelected ? "Included" : "Tap to add"}</span>
                        <span
                          className={`flex h-7 w-7 items-center justify-center border-2 ${isSelected ? "border-on-surface bg-background" : "border-on-surface"}`}
                        >
                          <span
                            className={`h-3.5 w-3.5 ${isSelected ? "bg-on-surface" : "bg-transparent"}`}
                          />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="border-2 border-on-surface bg-surface p-6 md:p-8">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <div className="text-reveal-wrap">
                    <h2
                      className="text-2xl font-bold uppercase tracking-[-0.03em] md:text-[2rem]"
                      data-reveal-text
                    >
                      05. Your Details
                    </h2>
                  </div>
                  <p className="mt-1 max-w-2xl text-[15px] leading-[1.6] text-on-surface-variant">
                    Add the contact info we need to send the reservation and any
                    notes for the barber.
                  </p>
                </div>
                <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-secondary">
                  Required
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                    First Name
                  </span>
                  <input
                    value={customer.firstName}
                    onChange={(event) =>
                      updateCustomer("firstName", event.target.value)
                    }
                    className="w-full border-2 border-on-surface bg-background px-4 py-3 text-[15px] outline-none transition-colors focus:bg-surface-container-highest"
                    placeholder="Jordan"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                    Last Name
                  </span>
                  <input
                    value={customer.lastName}
                    onChange={(event) =>
                      updateCustomer("lastName", event.target.value)
                    }
                    className="w-full border-2 border-on-surface bg-background px-4 py-3 text-[15px] outline-none transition-colors focus:bg-surface-container-highest"
                    placeholder="Miles"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                    Email
                  </span>
                  <input
                    value={customer.email}
                    onChange={(event) =>
                      updateCustomer("email", event.target.value)
                    }
                    className="w-full border-2 border-on-surface bg-background px-4 py-3 text-[15px] outline-none transition-colors focus:bg-surface-container-highest"
                    placeholder="jordan@domain.com"
                    type="email"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                    Phone
                  </span>
                  <input
                    value={customer.phone}
                    onChange={(event) =>
                      updateCustomer("phone", event.target.value)
                    }
                    className="w-full border-2 border-on-surface bg-background px-4 py-3 text-[15px] outline-none transition-colors focus:bg-surface-container-highest"
                    placeholder="(555) 019-2000"
                    type="tel"
                    required
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
                    Notes for the Barber
                  </span>
                  <textarea
                    value={customer.notes}
                    onChange={(event) =>
                      updateCustomer("notes", event.target.value)
                    }
                    className="min-h-32 w-full border-2 border-on-surface bg-background px-4 py-3 text-[15px] outline-none transition-colors focus:bg-surface-container-highest"
                    placeholder="Low fade, keep the sides tight, leave weight on top."
                    rows={4}
                  />
                </label>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 lg:self-start lg:sticky lg:top-24">
            <div className="border-2 border-on-surface bg-primary p-6 text-background shadow-[12px_12px_0_rgb(0_0_0_/_0.08)] md:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-dashed border-background/60 pb-4">
                <div>
                  <h2 className="text-2xl font-bold uppercase tracking-[-0.03em]">
                    Your Chair
                  </h2>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                    Live booking summary
                  </p>
                </div>
                <span className="border border-background px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em]">
                  {bookingCode ? "Confirmed" : "Draft"}
                </span>
              </div>

              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                      Service
                    </span>
                    <span className="block text-[16px] font-bold uppercase tracking-[-0.03em]">
                      {selectedService.name}
                    </span>
                    <span className="block mt-1 font-mono text-[12px] uppercase tracking-[0.18em] text-background/70">
                      {selectedService.duration}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                    {currency.format(selectedService.price)}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                      Barber
                    </span>
                    <span className="block text-[16px] font-bold uppercase tracking-[-0.03em]">
                      {selectedBarber.name}
                    </span>
                    <span className="block mt-1 font-mono text-[12px] uppercase tracking-[0.18em] text-background/70">
                      {selectedBarber.role}
                    </span>
                  </div>
                  <div className="h-10 w-10 overflow-hidden border border-background p-0.5">
                    <img
                      src={selectedBarber.image}
                      alt={selectedBarber.name}
                      className="h-full w-full object-cover grayscale"
                    />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                      Appointment
                    </span>
                    <span className="block text-[16px] font-bold uppercase tracking-[-0.03em]">
                      {formatBookingDate(selectedDateKey)}
                    </span>
                    <span className="block mt-1 font-mono text-[12px] uppercase tracking-[0.18em] text-background/70">
                      {selectedTime || "Choose a time"}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-background/70">
                    {selectedDay?.isClosed ? "Closed" : "Open"}
                  </span>
                </div>

                <div className="border-t border-dashed border-background/60 pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-2xl font-bold uppercase tracking-[-0.03em]">
                      Total
                    </span>
                    <span className="text-[clamp(2rem,4vw,2.75rem)] font-bold uppercase tracking-[-0.05em]">
                      {currency.format(totalPrice)}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                    Estimated duration: {totalDuration}
                  </p>
                </div>

                <div className="space-y-3 border-t border-dashed border-background/60 pt-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                    Add-ons
                  </div>
                  {selectedAddOns.length > 0 ? (
                    <div className="space-y-2">
                      {selectedAddOns.map((addon) => (
                        <div
                          key={addon.id}
                          className="flex items-center justify-between gap-4 border border-background/30 px-3 py-2"
                        >
                          <span className="text-[13px] uppercase tracking-[-0.02em]">
                            {addon.name}
                          </span>
                          <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                            +{currency.format(addon.price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[14px] leading-[1.6] text-background/80">
                      Nothing added yet. Extras appear here as you select them.
                    </p>
                  )}
                </div>

                {errorMessage ? (
                  <div className="border border-background/60 bg-background px-4 py-3 text-[13px] leading-[1.55] text-on-surface">
                    {errorMessage}
                  </div>
                ) : null}

                {bookingCode ? (
                  <div className="border border-background/60 bg-background px-4 py-4 text-on-surface">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-on-surface-variant">
                      Reservation secured
                    </div>
                    <div className="mt-2 text-2xl font-bold uppercase tracking-[-0.04em]">
                      {bookingCode}
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.6] text-on-surface-variant">
                      We have a hold on this chair. Watch for the confirmation
                      text and arrive 10 minutes early.
                    </p>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={!canConfirm}
                  className={`flex w-full items-center justify-center border-2 border-background px-4 py-4 font-mono text-[13px] uppercase tracking-[0.18em] transition-all duration-300 ${canConfirm ? "bg-background text-on-surface hover:-translate-y-0.5" : "cursor-not-allowed bg-background/25 text-background/60"}`}
                >
                  {bookingCode ? "Update Reservation" : "Confirm Booking"}
                </button>

                {bookingCode ? (
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full border-background bg-transparent text-background hover:bg-background hover:text-on-surface"
                    onClick={() => {
                      setBookingCode("");
                      setErrorMessage("");
                    }}
                  >
                    Edit Booking
                  </Button>
                ) : null}

                <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-background/70">
                  By confirming, you agree to our 24h cancellation policy.
                </p>
              </div>
            </div>

            <div className="mt-8 hidden border-2 border-on-surface bg-surface-container-low p-6 lg:block">
              <h3 className="mb-2 font-mono text-[12px] uppercase tracking-[0.18em] text-on-surface-variant">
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
        </form>
      </section>

      <Footer />
    </main>
  );
}
