import Image from "next/image";
import type { ListedProject, ListLinkKind } from "@/data/projectList";

// One line per project: name and date. Click a line to drop down the bullets,
// skills and links. Native <details>, so it needs no client script.

const LINK_LABEL: Record<ListLinkKind, string> = {
  site: "site",
  github: "github",
  video: "video",
  devpost: "devpost",
  doc: "paper",
  journal: "work journal",
  presentation: "presentation",
};

function Row({ project: p }: { project: ListedProject }) {
  return (
    <li className="border-b border-black/10 last:border-b-0">
      <details className="group">
        <summary className="flex cursor-pointer list-none items-start gap-2 py-2.5 [&::-webkit-details-marker]:hidden">
          <span
            aria-hidden
            className="mt-px inline-block w-3 shrink-0 text-black/50 transition-transform group-open:rotate-90"
          >
            ›
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline justify-between gap-3">
              <span>{p.name}</span>
              <span className="shrink-0 text-sub text-black/50">{p.date}</span>
            </span>
            <span className="block text-sub leading-snug text-black/60">
              {p.tagline}
            </span>
          </span>
        </summary>

        <div className="space-y-3 pb-4 pl-5 text-sub leading-snug">
          {p.image && !p.extraImages && (
            <div
              className="relative aspect-video w-full max-w-xl overflow-hidden rounded-md border border-black/10"
              style={{ backgroundColor: p.imageBg ?? "#f1efe9" }}
            >
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                unoptimized={p.image.src.endsWith(".svg")}
                sizes="(min-width: 640px) 560px, 100vw"
                className="object-contain"
                style={{
                  objectPosition: p.imagePosition ?? "center",
                  transform: p.imageScale ? `scale(${p.imageScale})` : undefined,
                }}
              />
            </div>
          )}

          {p.image && p.extraImages && (
            // One row, all the same height: each image's share of the width follows
            // its aspect ratio.
            <div className="flex w-full max-w-xl items-start gap-2">
              {[p.image, ...p.extraImages].map((img) => {
                const ratio = (img.width ?? 16) / (img.height ?? 9);
                return (
                  <div
                    key={img.src}
                    className="relative min-w-0 overflow-hidden rounded-md border border-black/10"
                    style={{
                      flex: `${ratio} 1 0%`,
                      aspectRatio: String(ratio),
                      backgroundColor: p.imageBg ?? "#f0efea",
                    }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 640px) 560px, 100vw"
                      className="object-contain"
                    />
                  </div>
                );
              })}
            </div>
          )}

          <ul className="space-y-1.5">
            {p.bullets.map((b) => (
              <li key={b} className="flex gap-2">
                <span aria-hidden>-</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {p.skills.length > 0 && (
            <p className="text-black/60">
              {p.skills.map((s) => s.label).join(", ")}
            </p>
          )}

          {p.links.length > 0 && (
            <p className="flex flex-wrap gap-x-4">
              {p.links.map((link) => (
                <a
                  key={link.kind}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2f55d4] underline hover:text-[#2443ad]"
                >
                  {LINK_LABEL[link.kind]}
                </a>
              ))}
            </p>
          )}
        </div>
      </details>
    </li>
  );
}

export default function ProjectList({
  projects,
}: {
  projects: ListedProject[];
}) {
  return (
    <ul>
      {projects.map((p) => (
        <Row key={p.slug} project={p} />
      ))}
    </ul>
  );
}
