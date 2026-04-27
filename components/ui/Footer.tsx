import { contactEmail } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-white/[0.48] sm:flex-row">
        <p>© {new Date().getFullYear()} Parthiv Savaram. Premium web portfolio.</p>
        <a className="transition hover:text-white" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
      </div>
    </footer>
  );
}
