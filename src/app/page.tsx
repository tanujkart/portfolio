import Image from "next/image";
import ProjectList from "@/components/ProjectList";
import ReadingPanel from "@/components/ReadingPanel";
import { PanelTrigger, SplitLayout } from "@/components/SidePanels";
import { PROJECT_LIST } from "@/data/projectList";
import { ARTICLES, BOOKS, WANT_TO_READ } from "@/data/reading";

export default function Home() {
  return (
    <SplitLayout
      panels={{
        projects: {
          title: "Projects",
          content: <ProjectList projects={PROJECT_LIST} />,
        },
        reading: {
          title: "Reading",
          content: (
            <ReadingPanel
              books={BOOKS}
              wantToRead={WANT_TO_READ}
              articles={ARTICLES}
            />
          ),
        },
      }}
    >
      <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-start justify-start px-6 pb-16 pt-8 text-left">
        <div className="group relative mb-6 w-full overflow-hidden rounded-md">
          <Image
            src="/banner.png"
            alt="A golden sunset over Sausalito, California"
            width={2172}
            height={724}
            priority
            sizes="(min-width: 896px) 848px, 100vw"
            className="aspect-[3/1] w-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-neutral-600/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="text-2xl text-white">Sausalito, CA</span>
          </div>
        </div>

        <div className="w-full space-y-3 text-base leading-snug">
          <p>Hi, I’m Tanuj. I enjoy learning.</p>

          <p>
            Currently, I’m an analyst at <a href="https://moe-capital.com" target="_blank" rel="noopener noreferrer" className="underline decoration-black/30 decoration-1 underline-offset-[3px] hover:decoration-black">MoE Capital</a>, an early-stage venture fund investing in agentic infrastructure, AI-native applications and AI for Science. Before that, I worked across
            engineering and growth at <a href="https://effluentco.com" target="_blank" rel="noopener noreferrer" className="underline decoration-black/30 decoration-1 underline-offset-[3px] hover:decoration-black">Effluent</a>, an intelligence platform for water
            utilities.
          </p>

          <div className="space-y-1">
            <p>Previously, I’ve shipped</p>
            <ul className="space-y-1">
              <li className="flex gap-2">
                <span aria-hidden>-</span>
                <span>
                  Smart glasses for dementia care that received 400k+ interactions
                  in 1 week backed by the{" "}
                  <a href="https://fisher.wharton.upenn.edu/" target="_blank" rel="noopener noreferrer" className="underline decoration-black/30 decoration-1 underline-offset-[3px] hover:decoration-black">University of Pennsylvania M&amp;T program</a>
                </span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden>-</span>
                <span>
                  Second brain tools for onboarding backed by the{" "}
                  <a href="https://innovate.unc.edu/1789-student-venture-fund/" target="_blank" rel="noopener noreferrer" className="underline decoration-black/30 decoration-1 underline-offset-[3px] hover:decoration-black">1789 Student Venture Fund</a>,{" "}
                  <a href="https://visibleventures.com/" target="_blank" rel="noopener noreferrer" className="underline decoration-black/30 decoration-1 underline-offset-[3px] hover:decoration-black">Visible Ventures</a>, and{" "}
                  <a href="https://www.nvidia.com/en-us/startups/" target="_blank" rel="noopener noreferrer" className="underline decoration-black/30 decoration-1 underline-offset-[3px] hover:decoration-black">NVIDIA Inception Program</a>
                </span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden>-</span>
                <span>And lots more…</span>
              </li>
            </ul>
          </div>

          <p>
            On the side, I&apos;m exploring brain-computer interfaces, training
            environments, context layers, and the healthcare system.
          </p>

          <p>
            Outside of work, I enjoy playing Spikeball, going on runs, trying
            new food, playing crosswords, and thrifting.
          </p>

          <p>
            Always happy to chat. Reach out: <span className="underline decoration-black/30 decoration-1 underline-offset-[3px]">tanuj.karth [at] gmail [dot] com</span>
          </p>
        </div>

        <nav
          aria-label="Links"
          className="mt-12 flex w-full items-center justify-center gap-2 whitespace-nowrap text-base sm:gap-4"
        >
          <PanelTrigger
            id="projects"
            label="Projects"
            className="cursor-pointer text-[#2f55d4] underline hover:text-[#2443ad]"
          />
          <span aria-hidden="true">/</span>
          <a
            href="https://www.linkedin.com/in/tanujkart"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2f55d4] underline hover:text-[#2443ad]"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="https://github.com/tanujkart"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2f55d4] underline hover:text-[#2443ad]"
          >
            GitHub
          </a>
          <span aria-hidden="true">/</span>
          <PanelTrigger
            id="reading"
            label="Reading"
            className="cursor-pointer text-[#2f55d4] underline hover:text-[#2443ad]"
          />
        </nav>
      </main>
    </SplitLayout>
  );
}
