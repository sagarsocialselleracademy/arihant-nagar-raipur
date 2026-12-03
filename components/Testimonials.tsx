import { PROJECT } from "@/lib/project";

export function Testimonials() {
  if (PROJECT.testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="bg-[#161616] text-[#F5F1EA] py-16 sm:py-24 border-t border-[#F5F1EA]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECT.testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="rounded-2xl bg-[#0E0E0E] border border-[#F5F1EA]/10 p-6 space-y-4"
            >
              <p className="text-sm text-[#F5F1EA]/85 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="text-xs font-semibold text-[#C8A96A]">
                {t.name}
                {t.detail ? ` · ${t.detail}` : ""}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
