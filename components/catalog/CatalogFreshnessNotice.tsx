import type { ReactNode } from "react";
import { BRAND_NAME } from "@/lib/brand/brand-identity";

type Props = {
  className?: string;
};

/** Change this when the catalog note is rewritten. About uses the same date. */
export const CATALOG_AS_OF_LABEL = "December 29, 2026";

const link =
  "font-medium text-[#e11d48] underline-offset-2 hover:underline";
const lead = "font-semibold text-[#f5f5f5]";

type Source = { href: string; label: string };

type ToolNews = {
  name: string;
  released: string;
  body: string;
  sources: Source[];
};

type Festival = {
  id: string;
  short: string;
  name: string;
  deadline: string;
  deadlineNote?: string;
  fee: string;
  where: string;
  facts: [string, string][];
  body: string;
  rights?: string;
  sources: Source[];
};

const TOOL_GROUPS: { title: string; tools: ToolNews[] }[] = [
  {
    title: "Video",
    tools: [
      {
        name: "Kling 4.5 Preview",
        released: "December 14, 2026",
        body: "Kling’s newest video model creates a scene of up to 45 seconds, as one continuous take or several shots, with dialogue, music, and sound effects. It is now open to everyone. You can test a scene as a low-resolution 480p draft without a subscription, using your account credits, and then make a 1080p version if your account offers it. On Kling’s site, you can start from a written description, an opening image, or an opening and a closing image. Kling 4.0 remains the option for 4K.",
        sources: [{ href: "https://kling.ai/feature/kling-4-5-preview", label: "Kling" }],
      },
      {
        name: "Muse Video 2",
        released: "December 16, 2026",
        body: "Meta’s new model generates clips of up to 30 seconds with sound. You can continue a clip into the next shot, or edit an existing clip to change its style, its camera move, or an object in the frame. Reference images help keep characters consistent. The output is limited to 720p, so plan to upscale for a large screen. It is available in Meta’s Muse app.",
        sources: [
          {
            href: "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/",
            label: "Meta",
          },
        ],
      },
      {
        name: "Seedance 2.6",
        released: "December 16, 2026",
        body: "ByteDance says this update follows detailed instructions more closely and handles fast action better than Seedance 2.5. Clips run up to 30 seconds with sound, guided by up to 50 reference images, videos, and audio files. You can also change one moment in a clip and leave the rest alone. On Dreamina, 1080p is standard and 4K is limited to approved accounts. Seedance 2.6 Flash is a faster, cheaper version for trying out ideas.",
        sources: [{ href: "https://dreamina.capcut.com/seedance/seedance-2-6", label: "Dreamina" }],
      },
      {
        name: "PixVerse V7",
        released: "December 15, 2026",
        body: "A test mode in PixVerse V7 generates up to 60 seconds and 40 shots at once, with sound, at up to 2K. You can write exact times into your instructions to decide when a cut, a line of dialogue, or a music cue happens. It is available in the PixVerse web and mobile apps.",
        sources: [{ href: "https://pixverse.ai/en/blog/pixverse-unveils-v7", label: "PixVerse" }],
      },
      {
        name: "HappyWan",
        released: "December 8, 2026",
        body: "Alibaba’s model creates scenes of up to 45 seconds and accepts up to 70 references, including sketches that show where the camera and the actors should move. The faster HappyWan Prime version, offered through Alibaba Cloud, can deliver 4K with HDR.",
        sources: [
          { href: "https://www.happywan.com/", label: "HappyWan" },
          {
            href: "https://www.alibabacloud.com/help/en/model-studio/happywan-prime",
            label: "HappyWan Prime",
          },
        ],
      },
      {
        name: "Google Flow agent",
        released: "December 15, 2026",
        body: "The redesigned assistant in Google Flow helps you plan a shot list, generate the shots, add narration and music, and assemble a video of up to 60 seconds in one chat. Afterward, you can replace a single shot or adjust the timing of the voiceover. Early access is limited to eligible Google AI Ultra subscribers on desktop, and Google plans a wider release in early 2027.",
        sources: [
          {
            href: "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview/",
            label: "Google",
          },
        ],
      },
    ],
  },
  {
    title: "Images",
    tools: [
      {
        name: "Midjourney V9",
        released: "December 9, 2026",
        body: "Midjourney’s new default model produces finer detail and understands longer scene descriptions. Its updated editor is better at keeping faces and characters consistent from scene to scene, and a new upscaler enlarges images to 4K. Your existing style codes and moodboards still work.",
        sources: [{ href: "https://www.midjourney.com/updates/version-9", label: "Midjourney" }],
      },
      {
        name: "Nano Banana 3",
        released: "December 8, 2026",
        body: "Google’s image model lets you select one object and edit it while the rest of the picture stays the same. It can also split a flat image into separate layers and create elements on a transparent background, which is useful for posters, storyboards, and compositing. Try it in the Gemini app or Google Flow.",
        sources: [
          {
            href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
            label: "Google",
          },
        ],
      },
    ],
  },
  {
    title: "Sound and music",
    tools: [
      {
        name: "Eleven Dubbing v2.5 and Eleven Lipsync",
        released: "December 15 and 17, 2026",
        body: "ElevenLabs’ new dubbing model translates speech and singing into more than 90 languages while preserving the original performance. Eleven Lipsync then adjusts the speakers’ mouth movements to match the new audio and leaves listeners in the shot untouched. You can also use it to replace a line, as long as the new line is the same length. ElevenLabs lists handling of multiple speakers in a dub as a feature for enterprise customers.",
        sources: [
          { href: "https://elevenlabs.io/blog/eleven-dubbing-v2-5", label: "Dubbing v2.5" },
          { href: "https://elevenlabs.io/blog/eleven-lipsync", label: "Lipsync" },
        ],
      },
      {
        name: "Mirelo SFX 2.1",
        released: "December 15, 2026",
        body: "Mirelo generates sound effects and background ambience to match your footage. This version works in stereo, so a passing car moves from one side to the other while dialogue stays in the center. It is available on Mirelo and inside Runway.",
        sources: [{ href: "https://mirelo.ai/blog/mirelo-sfx-2-1-runway", label: "Mirelo" }],
      },
      {
        name: "Suno Studio 2.1",
        released: "December 21, 2026",
        body: "You can now place your edit on the Suno Studio timeline and compose music against the picture. Edits can snap to individual frames. Studio 2.1 requires a Premier or Platinum plan, and video export is limited to 10 minutes at about 720p.",
        sources: [{ href: "https://help.suno.com/en/articles/15371649", label: "Suno" }],
      },
      {
        name: "Lyria 4",
        released: "December 15, 2026",
        body: "Google’s music model creates tracks of up to five minutes and can build on a recording of your own. You can rework one section or replace one instrument without regenerating the whole track. It is available in Google Flow Music, with an early preview in the Gemini app for eligible Ultra subscribers.",
        sources: [
          {
            href: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/",
            label: "Google",
          },
        ],
      },
    ],
  },
  {
    title: "Finishing and 3D",
    tools: [
      {
        name: "FLUX Video Upscale V2",
        released: "December 22, 2026",
        body: "Black Forest Labs’ upscaler raises the resolution of clips up to 60 seconds long and keeps the audio in sync. Precise mode stays close to the original. Creative mode adds more detail and can take a 480p clip to 4K in one step. It is available in FLUX Studio.",
        sources: [{ href: "https://docs.bfl.ml/release-notes", label: "Black Forest Labs" }],
      },
      {
        name: "World Labs Marble",
        released: "Closes January 8, 2027",
        body: "If you built 3D sets in Marble, download anything you want to keep before it shuts down. World Labs points users to Atlas, its new product.",
        sources: [
          { href: "https://docs.worldlabs.ai/discontinuation", label: "What to download" },
          { href: "https://atlas.worldlabs.ai/", label: "Atlas" },
        ],
      },
    ],
  },
];

const FESTIVALS: Festival[] = [
  {
    id: "chroma",
    short: "Chroma Awards",
    name: "The Chroma Awards — Online",
    deadline: "January 7, 2027",
    fee: "Free",
    where: "Online",
    facts: [
      ["Deadline", "January 7, 2027, at 11:45 p.m. Pacific Time"],
      ["Winners", "Around February 11, 2027"],
      ["Prizes", "More than $450,000 in total, including $38,000 for film and TV"],
    ],
    body: "This competition from ElevenLabs covers film, music videos, advertising, games, and more. Any AI tool is allowed, and earlier work qualifies if it was never entered in a past Chroma or Project Odyssey season. Your film must be posted at a public link. The official rules give January 10, 2027, as the closing date, so follow the earlier date shown on the website.",
    rights:
      "You keep ownership and give ElevenLabs and its sponsors a perpetual license to use and edit your entry to judge the contest and to promote the contest and their products. Opting in to distribution gives streaming partners a separate perpetual, royalty-free license.",
    sources: [
      { href: "https://chromaawards.com/", label: "Chroma Awards" },
      { href: "https://chromaawards.com/terms", label: "Official rules" },
    ],
  },
  {
    id: "busan",
    short: "Busan",
    name: "Busan International Short Film Festival, AI Competition — South Korea",
    deadline: "January 11, 2027",
    fee: "€15",
    where: "Busan",
    facts: [
      ["Festival dates", "April 22–27, 2027"],
      ["Prizes", "Two awards of KRW 3,000,000 each"],
    ],
    body: "One of Asia’s established short film festivals is adding an AI competition. It accepts films under 30 minutes, completed since the start of 2026, that use generative AI in the script, visuals, or sound. The film itself must state that AI was used and name the tools, and you must include material showing your process. As a rule, the film should be having its Korean premiere. Apply through the form on the festival’s website.",
    sources: [
      { href: "https://www.bisff.org/eng/page/?pid=recruitment01", label: "BISFF submissions" },
    ],
  },
  {
    id: "berlin",
    short: "Berlin",
    name: "Berlin AI Film Festival — Germany",
    deadline: "January 20, 2027",
    deadlineNote: "Deadline extended",
    fee: "$40 or $50",
    where: "Berlin",
    facts: [
      ["Extended deadline", "January 20, 2027"],
      ["Fee", "$40 for Full AI and Hybrid; $50 for Feature and Vertical"],
      ["Festival dates", "February 16–17, 2027"],
    ],
    body: "Films of any length completed after January 1, 2024, are eligible. AI can be part of the screenplay, visuals, sound, or editing, and films about AI also qualify. Films in other languages need English subtitles.",
    rights:
      "You keep the copyright. The festival may screen the film and use excerpts for promotion.",
    sources: [{ href: "https://filmfreeway.com/AIBerlin", label: "FilmFreeway" }],
  },
  {
    id: "cannes",
    short: "Cannes",
    name: "World AI Film Festival — Cannes, France",
    deadline: "February 15, 2027",
    fee: "€30, then €60",
    where: "Cannes",
    facts: [
      ["Fee", "€30 through January 31, 2027; €60 afterward"],
      ["Festival dates", "April 6–7, 2027, at the Palais des Festivals"],
    ],
    body: "Categories include short films of 5–15 minutes, a new medium-length category of 15–29 minutes, features of more than 30 minutes, and series of at least two episodes. Filmmakers from countries with a local edition, including the United States, the United Kingdom, China, Japan, South Korea, and Brazil, must enter through that edition.",
    sources: [
      { href: "https://worldaifilmfestival.com/cannes-2027/", label: "WAiFF Cannes 2027" },
      {
        href: "https://worldaifilmfestival.com/wp-content/uploads/2026/12/WAIFF-2027-Competition-Rules.pdf",
        label: "Official rules (PDF)",
      },
    ],
  },
  {
    id: "rain",
    short: "+RAIN",
    name: "+RAIN Film Festival — Barcelona, Spain",
    deadline: "February 15, 2027",
    fee: "Free",
    where: "Barcelona",
    facts: [
      ["Deadline", "February 15, 2027, at 11:59 p.m. GMT+1"],
      ["Festival dates", "May 26–28, 2027"],
      ["Prize", "€1,500 for best international film"],
    ],
    body: "The fifth edition welcomes films made after January 1, 2025, that use AI in a meaningful way and explore what it makes possible. Include English subtitles and describe how you used AI. Music videos, teasers, and advertisements are excluded.",
    sources: [{ href: "https://www.upf.edu/web/rainfilmfest", label: "+RAIN Film Festival" }],
  },
  {
    id: "hkust",
    short: "HKUST",
    name: "HKUST AI Film Festival — Hong Kong",
    deadline: "February 28, 2027",
    fee: "Free",
    where: "Hong Kong",
    facts: [
      ["Festival dates", "May 22–23, 2027 (tentative)"],
      ["Theme", "Pulsant"],
      ["Prizes", "HK$30,000 shared with the music competition"],
    ],
    body: "The main competition accepts horizontal films longer than three minutes in any genre. A student category accepts films longer than one minute when every team member is a student.",
    sources: [
      {
        href: "https://amc.hkust.edu.hk/news/call-submissions-hkust-ai-film-festival-2027-pulsant",
        label: "HKUST call for submissions",
      },
    ],
  },
  {
    id: "aiffe",
    short: "AIFFE",
    name: "AI Film Festival Europe — Paris, France",
    deadline: "March 19, 2027",
    deadlineNote: "Opens January 7, 2027",
    fee: "Not stated",
    where: "Paris",
    facts: [
      ["Submissions", "January 7 to March 19, 2027"],
      ["Screening", "Mid-April 2027, venue to be announced"],
      ["Theme", "Europe 2050"],
    ],
    body: "Filmmakers anywhere can enter a film of up to 15 minutes that imagines Europe’s future. AI should be the main production tool. Publish the film publicly on YouTube with #SpecialForLeCinema and a tag for @lecinemafilms, then submit the link.",
    sources: [{ href: "https://lecinema.xyz/festivals/aiffe/", label: "AIFFE" }],
  },
  {
    id: "runway",
    short: "Runway",
    name: "Runway AI Festival — United States and Japan",
    deadline: "April 5, 2027",
    fee: "Free",
    where: "New York, Tokyo, Los Angeles",
    facts: [
      ["Deadline", "April 5, 2027, before noon Eastern Time"],
      ["Screenings", "New York on June 10, 2027; Tokyo on July 2, 2027; Los Angeles to be announced"],
      ["Grand Prix", "$50,000 plus 1,000,000 Runway credits"],
    ],
    body: "Enter an original film of 3–10 minutes in any genre that uses AI-generated video, along with a short description of the AI techniques you used.",
    rights:
      "You keep ownership and give Runway a perpetual license to show and edit the film, including for theatrical and streaming use.",
    sources: [
      { href: "https://aif.runway.com/", label: "Runway AI Festival" },
      { href: "https://aif.runway.com/terms-film", label: "Official terms" },
    ],
  },
  {
    id: "seoul",
    short: "Seoul",
    name: "Seoul International AI Film Festival — South Korea",
    deadline: "April 30, 2027",
    fee: "$20",
    where: "Seoul",
    facts: [
      ["Fee", "$20 per category"],
      ["Festival dates", "May 30–31, 2027"],
    ],
    body: "Earlier rounds close at the end of each month from January through March. An official selection does not guarantee a screening. The jury chooses 10 films to show in person, and their directors need to attend.",
    sources: [
      {
        href: "https://filmfreeway.com/SEOULINTERNATIONALAIFILMFESTIVAL",
        label: "FilmFreeway",
      },
    ],
  },
  {
    id: "ai-for-good",
    short: "AI for Good",
    name: "AI for Good Film Festival — Geneva, Switzerland",
    deadline: "May 1, 2027",
    deadlineNote: "Opens January 15, 2027",
    fee: "Not stated",
    where: "Geneva",
    facts: [
      ["Submissions", "January 15 to May 1, 2027"],
      ["Screening", "June 22, 2027, at Palexpo"],
      ["Prizes", "Finalists are invited to the AI for Good Global Summit, and winners receive a trophy"],
    ],
    body: "Run by the International Telecommunication Union, a United Nations agency, the festival looks for films of 1–10 minutes about how AI and technology influence the world. Films must be completed between September 1, 2026, and May 1, 2027, and AI must be central to how they were made.",
    rights:
      "You keep the copyright and allow the organizer to use the film, with credit, for festival promotion. If your film becomes a finalist, it cannot be fully available online before the event.",
    sources: [
      {
        href: "https://aiforgood.itu.int/ai-for-good-film-festival/",
        label: "AI for Good Film Festival",
      },
    ],
  },
];

function festivalFacts(f: Festival): [string, string][] {
  const isDeadline = ([label]: [string, string]) => /deadline|submissions/i.test(label);
  const isFee = ([label]: [string, string]) => label === "Fee";
  const deadline: [string, string] = f.facts.find(isDeadline) ?? ["Deadline", f.deadline];
  const fee: [string, string] = f.facts.find(isFee) ?? ["Fee", f.fee];
  return [deadline, fee, ...f.facts.filter((fact) => !isDeadline(fact) && !isFee(fact))];
}

function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
      {children}
    </a>
  );
}

function Sources({ sources }: { sources: Source[] }) {
  return (
    <>
      {sources.map((source, i) => (
        <span key={source.href}>
          {i > 0 && <span aria-hidden="true"> · </span>}
          <OutLink href={source.href}>{source.label}</OutLink>
        </span>
      ))}
    </>
  );
}

function Disclosure({
  show,
  hide,
  children,
}: {
  show: string;
  hide: string;
  children: ReactNode;
}) {
  return (
    <details className="group [&:not([open])>:not(summary)]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg border border-amber-700/70 px-3 py-2 font-semibold text-amber-100 hover:bg-amber-900/30 [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">{show}</span>
        <span className="hidden group-open:inline">{hide}</span>
        <span aria-hidden="true" className="transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="mt-3 min-w-0 space-y-4">{children}</div>
    </details>
  );
}

/**
 * Thin catalog chrome for time-sensitive filmmaker news.
 * December 29, 2026: a New Year greeting, December tool releases, and 2027 festival calls.
 */
export function CatalogFreshnessNotice({ className = "" }: Props) {
  return (
    <aside
      className={`w-full min-w-0 rounded-2xl border border-amber-800/45 bg-amber-950/25 px-4 py-4 text-left sm:px-5 ${className}`}
    >
      <p className="text-[11px] font-semibold tracking-[0.14em] text-amber-200/85">
        <span className="uppercase">Catalog note</span>
        <span> · {CATALOG_AS_OF_LABEL}</span>
      </p>
      <h2 className="mt-2 text-xl font-semibold leading-snug text-[#f5f5f5] sm:text-2xl">
        Happy 2027, filmmakers!
      </h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-[#d1d5db]">
        <p>
          From all of us at {BRAND_NAME}, we wish you a year of bold ideas,
          good collaborators, and finished films. The tools keep changing, and
          the story is still yours to tell.
        </p>
        <p>
          To start the year, here are the newest AI tools for video, images,
          and sound, followed by ten AI film festivals and competitions with
          deadlines in 2027.
        </p>

        <Disclosure show="Show the latest AI tools" hide="Hide the latest AI tools">
          <p>
            All five leaders on the{" "}
            <OutLink href="https://artificialanalysis.ai/video/leaderboard/text-to-video">
              Artificial Analysis video leaderboard
            </OutLink>{" "}
            came out in December 2026. In blind comparisons, viewers most often
            preferred clips from Kling 4.5 Preview and Muse Video 2, followed
            by Seedance 2.6, PixVerse V7, and HappyWan.
          </p>
          {TOOL_GROUPS.map((group) => (
            <section key={group.title} className="border-t border-amber-800/40 pt-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200/85">
                {group.title}
              </h3>
              <ul className="mt-2 space-y-3">
                {group.tools.map((tool) => (
                  <li key={tool.name}>
                    <p>
                      <strong className={lead}>{tool.name}</strong>
                      <span className="text-[13px] text-amber-100/70"> · {tool.released}</span>
                    </p>
                    <p>
                      {tool.body} <Sources sources={tool.sources} />
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </Disclosure>

        <Disclosure show="Show AI film festivals for 2027" hide="Hide AI film festivals for 2027">
          <div className="md:hidden">
            <p className="rounded-t-lg border border-amber-800/50 bg-amber-900/40 px-3 py-2 font-semibold text-[#f5f5f5]">
              Deadlines, fees, and locations
            </p>
            <ul className="divide-y divide-amber-800/40 overflow-hidden rounded-b-lg border border-t-0 border-amber-800/50">
              {FESTIVALS.map((f) => (
                <li key={f.id} className="px-3 py-2">
                  <div className="flex flex-wrap justify-between gap-x-3">
                    <a href={`#${f.id}`} className="font-medium text-[#f5f5f5] underline underline-offset-2">
                      {f.short}
                    </a>
                    <span>{f.deadline}</span>
                  </div>
                  <p className="text-[13px] text-[#c4c4c4]">
                    {f.fee === "Not stated" ? "Fee not stated" : f.fee} · {f.where}
                    {f.deadlineNote && ` · ${f.deadlineNote}`}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden overflow-x-auto rounded-lg border border-amber-800/50 md:block">
            <table className="w-full border-collapse text-left text-[13px] leading-snug">
              <caption className="border-b border-amber-800/50 bg-amber-900/40 px-3 py-2 text-left text-sm font-semibold text-[#f5f5f5]">
                Deadlines, fees, and locations, earliest deadline first
              </caption>
              <thead>
                <tr className="text-amber-100/90">
                  {["Festival", "Deadline", "Fee", "Location"].map((h) => (
                    <th key={h} scope="col" className="px-3 py-2 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FESTIVALS.map((f) => (
                  <tr key={f.id} className="border-t border-amber-800/40 align-top">
                    <th scope="row" className="px-3 py-2 font-medium text-[#f5f5f5]">
                      <a href={`#${f.id}`} className="hover:underline">
                        {f.short}
                      </a>
                    </th>
                    <td className="px-3 py-2">
                      <span className="whitespace-nowrap">{f.deadline}</span>
                      {f.deadlineNote && (
                        <span className="block text-xs text-amber-100/70">{f.deadlineNote}</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2">{f.fee}</td>
                    <td className="px-3 py-2">{f.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="rounded-lg border border-amber-400/55 bg-amber-900/35 px-3 py-2 text-[#f5f5f5]">
            <span className="font-semibold text-amber-200">Check the rights before you enter. </span>
            <a href="#chroma" className="font-semibold underline underline-offset-2">Chroma</a> and{" "}
            <a href="#runway" className="font-semibold underline underline-offset-2">Runway</a> ask
            for a perpetual license to use your film. Chroma and{" "}
            <a href="#aiffe" className="font-semibold underline underline-offset-2">AIFFE</a> require
            a public post, which can conflict with festivals that want an
            unreleased film, such as{" "}
            <a href="#ai-for-good" className="font-semibold underline underline-offset-2">AI for Good</a>.
          </p>

          {FESTIVALS.map((f, i) => (
            <section
              key={f.id}
              id={f.id}
              className="scroll-mt-24 space-y-2 border-t border-amber-800/40 pt-3"
            >
              <h3 className="text-base font-semibold leading-snug text-[#f5f5f5]">
                {i + 1}. {f.name}
              </h3>
              <div className="space-y-0.5">
                {festivalFacts(f).map(([label, value]) => (
                  <p key={label}>
                    <span className="font-semibold text-amber-100/90">{label}:</span> {value}
                  </p>
                ))}
              </div>
              <p>{f.body}</p>
              {f.rights && (
                <p className="rounded-lg border border-amber-400/55 bg-amber-900/45 px-3 py-2 text-[#f5f5f5]">
                  <span className="font-semibold text-amber-200">Rights. </span>
                  {f.rights}
                </p>
              )}
              <p>
                <Sources sources={f.sources} />
              </p>
            </section>
          ))}
        </Disclosure>

        <p className="text-[13px] leading-relaxed text-[#c4c4c4]">
          Checked against official sources on {CATALOG_AS_OF_LABEL}. Features,
          access, and festival rules can change, so review the original pages
          before you subscribe or submit.
        </p>
      </div>
    </aside>
  );
}
