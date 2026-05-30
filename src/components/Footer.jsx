import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t-2 border-on-surface bg-on-surface text-background">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 py-12 md:grid-cols-[1.25fr_0.75fr] md:gap-16 md:px-16 md:py-16">
        <div className="space-y-6">
          <div className="font-display text-3xl font-bold uppercase tracking-[-0.02em] md:text-4xl">
            The Shop
          </div>
          <p className="max-w-md text-[16px] leading-[1.6] text-background/75">
            A neighborhood staple since 2024. Building a legacy of craft and
            community, one cut at a time.
          </p>
          <div className="flex flex-wrap gap-6 font-mono text-[12px] uppercase tracking-[0.18em] text-background/80">
            <Link to="/">Instagram</Link>
            <Link to="/the-crew">Facebook</Link>
            <Link to="/book-a-cut">Twitter</Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 text-[12px] uppercase tracking-[0.18em] md:pt-2">
          <div className="space-y-3">
            <div className="border-b border-background/20 pb-2 font-mono text-background/50">
              Operations
            </div>
            <div className="space-y-2 font-mono leading-none text-background/90">
              <Link to="/services">Hours: Mon-Sat 9-7</Link>
              <Link to="/">Location: 123 Main St</Link>
              <Link to="/book-a-cut">Careers</Link>
            </div>
          </div>
          <div className="space-y-3">
            <div className="border-b border-background/20 pb-2 font-mono text-background/50">
              Engage
            </div>
            <div className="space-y-2 font-mono leading-none text-background/90">
              <Link to="/the-crew">Community</Link>
              <Link to="/services">Newsletter</Link>
              <Link to="/book-a-cut">Contact</Link>
            </div>
          </div>
          <div className="col-span-2 pt-4 font-mono text-[12px] uppercase tracking-[0.18em] text-background/65">
            © 2024 The Shop Barbers. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
