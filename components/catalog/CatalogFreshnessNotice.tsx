import type { ReactNode } from "react";

type Props = {
  className?: string;
};

/** Change this when the catalog note is rewritten. About uses the same date. */
export const CATALOG_AS_OF_LABEL = "December 15, 2026";

const link =
  "font-medium text-[#e11d48] underline-offset-2 hover:underline";

const COMPARE = [
  { href: "#omni-tokyo", name: "OMNI TOKYO", deadline: "December 31, 2026", fee: "Free", where: "Tokyo" },
  { href: "#berlin", name: "Berlin", deadline: "December 31, 2026", fee: "$40 or $50", where: "Berlin" },
  { href: "#cannes", name: "Cannes", deadline: "February 15, 2027", fee: "€30, then €60", where: "Cannes" },
  { href: "#rain", name: "+RAIN", deadline: "February 15, 2027", fee: "Not stated", where: "Barcelona" },
  { href: "#hkust", name: "HKUST", deadline: "February 28, 2027", fee: "Free", where: "Hong Kong" },
  { href: "#aiffe", name: "AIFFE", deadline: "March 19, 2027", fee: "Not stated", where: "Paris" },
  { href: "#runway", name: "Runway", deadline: "April 5, 2027", fee: "Free", where: "New York, Tokyo, Los Angeles" },
  { href: "#seoul", name: "Seoul", deadline: "April 30, 2027", fee: "Not stated", where: "Seoul" },
] as const;

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p>
      <span className="font-semibold text-amber-100/90">{label}:</span>{" "}
      {children}
    </p>
  );
}

function Rights({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-amber-400/55 bg-amber-900/45 px-3 py-2 text-[#f5f5f5]">
      <span className="font-semibold text-amber-200">Rights. </span>
      {children}
    </p>
  );
}

/**
 * Thin catalog chrome for time-sensitive filmmaker news.
 * December 15, 2026: open 2027 AI film festival calls.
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
      <h2 className="mt-2 text-lg font-semibold leading-snug text-[#f5f5f5]">
        Eight AI Film Festivals Open for Submissions: Deadlines, Fees and
        Rules for 2027
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#d1d5db]">
        <p>
          Eight AI film festivals are currently accepting submissions for their
          2027 editions, with screenings planned in Tokyo, Berlin, Cannes,
          Barcelona, Hong Kong, Paris, Seoul, and New York.
        </p>
        <p>
          The following guide summarizes the submission requirements published
          by each organizer, including deadlines, entry fees, eligible formats,
          screening dates, and important terms. Information was checked against
          the organizers’ official pages on December 15, 2026. Festival
          requirements can change, so check the original rules and submission
          form before entering.
        </p>
        <details className="group [&:not([open])>:not(summary)]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg border border-amber-700/70 px-3 py-2 font-semibold text-amber-100 [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show deadlines, fees, and rules</span>
            <span className="hidden group-open:inline">Hide deadlines, fees, and rules</span>
          </summary>
          <div className="mt-3 min-w-0 space-y-3">
        <div className="md:hidden">
          <p className="rounded-t-lg border border-amber-800/50 bg-amber-900/40 px-3 py-2 text-sm font-semibold text-[#f5f5f5]">
            Deadlines, fees, and locations, earliest deadline first
          </p>
          <ul className="divide-y divide-amber-800/40 overflow-hidden rounded-b-lg border border-t-0 border-amber-800/50">
            {COMPARE.map((row) => (
              <li key={row.href} className="space-y-0.5 px-3 py-2">
                <a href={row.href} className="font-medium text-[#f5f5f5] hover:underline">
                  {row.name}
                </a>
                <p>Deadline: {row.deadline}</p>
                <p>Fee: {row.fee}</p>
                <p>Location: {row.where}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden overflow-x-auto rounded-lg border border-amber-800/50 md:block">
          <table className="w-full min-w-[36rem] border-collapse text-left text-[13px] leading-snug">
            <caption className="border-b border-amber-800/50 bg-amber-900/40 px-3 py-2 text-left text-sm font-semibold text-[#f5f5f5]">
              Deadlines, fees, and locations, earliest deadline first
            </caption>
            <thead>
              <tr className="text-amber-100/90">
                <th scope="col" className="px-3 py-2 font-semibold">
                  Festival
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Deadline
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Fee
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Location
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-amber-800/40">
                <th scope="row" className="px-3 py-2 font-medium text-[#f5f5f5]">
                  <a href="#omni-tokyo" className="hover:underline">
                    OMNI TOKYO
                  </a>
                </th>
                <td className="px-3 py-2">December 31, 2026</td>
                <td className="px-3 py-2">Free</td>
                <td className="px-3 py-2">Tokyo</td>
              </tr>
              <tr className="border-t border-amber-800/40">
                <th scope="row" className="px-3 py-2 font-medium text-[#f5f5f5]">
                  <a href="#berlin" className="hover:underline">
                    Berlin
                  </a>
                </th>
                <td className="px-3 py-2">December 31, 2026</td>
                <td className="px-3 py-2">$40 or $50</td>
                <td className="px-3 py-2">Berlin</td>
              </tr>
              <tr className="border-t border-amber-800/40">
                <th scope="row" className="px-3 py-2 font-medium text-[#f5f5f5]">
                  <a href="#cannes" className="hover:underline">
                    Cannes
                  </a>
                </th>
                <td className="px-3 py-2">February 15, 2027</td>
                <td className="px-3 py-2">€30, then €60</td>
                <td className="px-3 py-2">Cannes</td>
              </tr>
              <tr className="border-t border-amber-800/40">
                <th scope="row" className="px-3 py-2 font-medium text-[#f5f5f5]">
                  <a href="#rain" className="hover:underline">
                    +RAIN
                  </a>
                </th>
                <td className="px-3 py-2">February 15, 2027</td>
                <td className="px-3 py-2">Not stated</td>
                <td className="px-3 py-2">Barcelona</td>
              </tr>
              <tr className="border-t border-amber-800/40">
                <th scope="row" className="px-3 py-2 font-medium text-[#f5f5f5]">
                  <a href="#hkust" className="hover:underline">
                    HKUST
                  </a>
                </th>
                <td className="px-3 py-2">February 28, 2027</td>
                <td className="px-3 py-2">Free</td>
                <td className="px-3 py-2">Hong Kong</td>
              </tr>
              <tr className="border-t border-amber-800/40">
                <th scope="row" className="px-3 py-2 font-medium text-[#f5f5f5]">
                  <a href="#aiffe" className="hover:underline">
                    AIFFE
                  </a>
                </th>
                <td className="px-3 py-2">March 19, 2027</td>
                <td className="px-3 py-2">Not stated</td>
                <td className="px-3 py-2">Paris</td>
              </tr>
              <tr className="border-t border-amber-800/40">
                <th scope="row" className="px-3 py-2 font-medium text-[#f5f5f5]">
                  <a href="#runway" className="hover:underline">
                    Runway
                  </a>
                </th>
                <td className="px-3 py-2">April 5, 2027</td>
                <td className="px-3 py-2">Free</td>
                <td className="px-3 py-2">New York, Tokyo, Los Angeles</td>
              </tr>
              <tr className="border-t border-amber-800/40">
                <th scope="row" className="px-3 py-2 font-medium text-[#f5f5f5]">
                  <a href="#seoul" className="hover:underline">
                    Seoul
                  </a>
                </th>
                <td className="px-3 py-2">April 30, 2027</td>
                <td className="px-3 py-2">Not stated</td>
                <td className="px-3 py-2">Seoul</td>
              </tr>
            </tbody>
          </table>
        </div>

        <section className="space-y-2 rounded-lg border border-amber-400/55 bg-amber-900/35 px-3 py-3">
          <h3 className="text-base font-semibold text-[#f5f5f5]">
            Rights and licensing
          </h3>
          <p>
            Three calls attach conditions that last beyond the competition.
            Read these before you submit.
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-[#f5f5f5]">
            <li>
              <a href="#omni-tokyo" className="font-semibold hover:underline">
                OMNI TOKYO
              </a>
              . A submission does not include a public screening. That needs
              separate permission.
            </li>
            <li>
              <a href="#berlin" className="font-semibold hover:underline">
                Berlin
              </a>
              . You keep the copyright. The festival may screen the film and
              use excerpts for promotion.
            </li>
            <li>
              <a href="#runway" className="font-semibold hover:underline">
                Runway
              </a>
              . You keep ownership, and you grant a perpetual license to show
              and edit the film, including theatrical and streaming use.
            </li>
          </ul>
        </section>

        <section
          id="omni-tokyo"
          className="scroll-mt-24 space-y-2 border-t border-amber-800/40 pt-3"
        >
          <h3 className="text-base font-semibold text-[#f5f5f5]">
            1. OMNI TOKYO — Japan
          </h3>
          <div className="space-y-0.5">
            <Fact label="Submission fee">Free</Fact>
            <Fact label="Deadline">December 31, 2026</Fact>
            <Fact label="Festival dates">January 16, 2027</Fact>
            <Fact label="Location">
              Digital Hollywood University, Ochanomizu, Tokyo
            </Fact>
          </div>
          <p>
            OMNI TOKYO is the first Tokyo edition of a festival launched in
            Australia in 2024.
          </p>
          <p>
            The festival accepts short films and animation running 1–10
            minutes, including credits, as well as commercials of up to 30
            seconds. Films must have been completed between December 1, 2025,
            and January 1, 2027.
          </p>
          <p>
            Generative AI must be used for either image or sound. All
            generative tools must be disclosed in the submission form or film
            credits. Live-action footage is permitted, and films already
            available online or screened at other festivals remain eligible.
          </p>
          <p>
            The deadline is December 31, 2026, at 11:59 p.m. Pacific Time,
            equivalent to January 1, 2027, at 4:59 p.m. in Tokyo.
          </p>
          <p>
            <span className="font-semibold text-[#f5f5f5]">Kling Award:</span>{" "}
            Films must be made with Kling’s own service for at least 50% of
            the film’s body, excluding titles. Entrants must provide a Kling
            user ID. Only footage generated through the Kling service counts
            toward this requirement.
          </p>
          <p className="font-semibold text-[#f5f5f5]">Awards:</p>
          <ul className="list-disc space-y-0.5 pl-5">
            <li>Best Short Film: ¥100,000</li>
            <li>Best Animation: ¥100,000</li>
            <li>Best Commercial: ¥50,000</li>
            <li>Kling Award: ¥50,000</li>
          </ul>
          <p>The total prize pool is ¥500,000 or more.</p>
          <Rights>
            A submission does not include a public screening. That needs
            separate permission.
          </Rights>
          <p>
            Submit:{" "}
            <a
              href="https://filmfreeway.com/omni-tokyo"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              FilmFreeway
            </a>
            <br />
            Official rules:{" "}
            <a
              href="https://www.omnitokyo.com/2027/"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              OMNI TOKYO 2027
            </a>
          </p>
        </section>

        <section
          id="berlin"
          className="scroll-mt-24 space-y-2 border-t border-amber-800/40 pt-3"
        >
          <h3 className="text-base font-semibold text-[#f5f5f5]">
            2. AI Film Festival Berlin — Germany
          </h3>
          <div className="space-y-0.5">
            <Fact label="Submission fee">
              $40 (Full AI and Hybrid); $50 (Feature and Vertical)
            </Fact>
            <Fact label="Extended deadline">December 31, 2026</Fact>
            <Fact label="Festival dates">February 16–17, 2027</Fact>
          </div>
          <p>
            The second edition of AI Film Festival Berlin welcomes films of any
            length, provided they were completed after January 1, 2024.
            Filmmakers from any country may participate.
          </p>
          <p>
            AI involvement can be in the screenplay, visuals, sound, or
            editing. Films exploring artificial intelligence as a subject are
            also eligible.
          </p>
          <p>
            Films in languages other than English must include English
            subtitles.
          </p>
          <p>Submissions must include:</p>
          <ul className="list-disc space-y-0.5 pl-5">
            <li>A screening link</li>
            <li>A film synopsis</li>
            <li>Credits</li>
            <li>A film still</li>
          </ul>
          <p>
            The submission fee is non-refundable and remains with the festival.
          </p>
          <Rights>
            Filmmakers retain copyright ownership. By entering, they grant the
            festival permission to screen the film and use excerpts for
            promotional purposes.
          </Rights>
          <p>
            Submit:{" "}
            <a
              href="https://filmfreeway.com/AIBerlin"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              FilmFreeway — AI Film Festival Berlin
            </a>
          </p>
        </section>

        <section
          id="cannes"
          className="scroll-mt-24 space-y-2 border-t border-amber-800/40 pt-3"
        >
          <h3 className="text-base font-semibold text-[#f5f5f5]">
            3. World AI Film Festival — Cannes, France
          </h3>
          <div className="space-y-0.5">
            <Fact label="Submission fee">
              €30 through January 31, 2027; €60 afterward
            </Fact>
            <Fact label="Final deadline">
              February 15, 2027, at 11:59 p.m.
            </Fact>
            <Fact label="Festival dates">April 6–7, 2027</Fact>
            <Fact label="Location">Palais des Festivals, Cannes</Fact>
          </div>
          <p>
            The World AI Film Festival (WAiFF) accepts short films, feature
            films, and series.
          </p>
          <p className="font-semibold text-[#f5f5f5]">Eligible formats:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Short films: 5–15 minutes, with a genuine narrative and a
              production journal documenting the main AI tools used, where they
              were applied, and the contribution of human creators.
            </li>
            <li>
              Feature films: Over 30 minutes, completed in 2026 or 2027.
            </li>
            <li>
              Series: At least two episodes, each running 5–30 minutes.
            </li>
          </ul>
          <p>
            Films must be submitted in HD .mp4 or .mov format, in English or
            with English subtitles embedded in the picture. Finalists must also
            provide a French-subtitled version.
          </p>
          <p>Each entry requires a film still and director biography.</p>
          <p>
            The festival operates national editions for filmmakers in the
            United States, United Kingdom, China, Japan, South Korea,
            Argentina, Turkey, Brazil, and the West African countries listed in
            its official rules. Filmmakers should check the applicable national
            eligibility requirements before submitting.
          </p>
          <p>
            Official festival page:{" "}
            <a
              href="https://worldaifilmfestival.com/cannes-2027/"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              WAiFF Cannes 2027
            </a>
            <br />
            Competition rules:{" "}
            <a
              href="https://worldaifilmfestival.com/wp-content/uploads/2026/09/WAIFF-Competition-Rules-Edition-2027_LATEST.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              2027 Official Rules (PDF)
            </a>
          </p>
        </section>

        <section
          id="rain"
          className="scroll-mt-24 space-y-2 border-t border-amber-800/40 pt-3"
        >
          <h3 className="text-base font-semibold text-[#f5f5f5]">
            4. +RAIN Film Fest — Barcelona, Spain
          </h3>
          <div className="space-y-0.5">
            <Fact label="Deadline">
              February 15, 2027, at 11:59 p.m. GMT+1
            </Fact>
            <Fact label="Festival dates">May 26–28, 2027</Fact>
            <Fact label="Locations">
              Universitat Pompeu Fabra and CCCB, Barcelona
            </Fact>
          </div>
          <p>
            The fifth edition of +RAIN Film Fest focuses on meaningful
            applications of artificial intelligence in filmmaking.
          </p>
          <p>
            Eligible films must have been completed after January 1, 2025, and
            include English subtitles. Music videos, teasers, and
            advertisements are excluded.
          </p>
          <p>
            The call is open internationally to filmmakers aged 18 and older.
            The published submission rules recommend one film per individual or
            group.
          </p>
          <p>No maximum running time is specified in the published rules.</p>
          <p>
            Selection notifications are scheduled to begin on March 22, 2027.
          </p>
          <p>
            Official submission information:{" "}
            <a
              href="https://www.upf.edu/web/rainfilmfest"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Universitat Pompeu Fabra — +RAIN Film Fest
            </a>
          </p>
        </section>

        <section
          id="hkust"
          className="scroll-mt-24 space-y-2 border-t border-amber-800/40 pt-3"
        >
          <h3 className="text-base font-semibold text-[#f5f5f5]">
            5. HKUST AI Film Festival — Hong Kong
          </h3>
          <div className="space-y-0.5">
            <Fact label="Submission fee">Free</Fact>
            <Fact label="Deadline">February 28, 2027</Fact>
            <Fact label="Festival dates">May 22–23, 2027</Fact>
            <Fact label="Theme">Pulsant</Fact>
          </div>
          <p>
            The third HKUST AI Film Festival welcomes filmmakers from around
            the world.
          </p>
          <p>
            The main competition accepts horizontal films running more than
            three minutes, across all genres.
          </p>
          <p>
            A separate student category accepts films longer than one minute.
            Every member of a participating team must be a student to qualify
            for this section.
          </p>
          <p>
            The total prize pool is HK$30,000, shared with the festival’s music
            competition.
          </p>
          <p>Selection notifications are scheduled for March 15, 2027.</p>
          <p>
            Official call for submissions:{" "}
            <a
              href="https://amc.hkust.edu.hk/news/call-submissions-hkust-ai-film-festival-2027-pulsant"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              HKUST AI Film Festival 2027 — Pulsant
            </a>
          </p>
        </section>

        <section
          id="aiffe"
          className="scroll-mt-24 space-y-2 border-t border-amber-800/40 pt-3"
        >
          <h3 className="text-base font-semibold text-[#f5f5f5]">
            6. AIFFE — Paris, France
          </h3>
          <div className="space-y-0.5">
            <Fact label="Submissions open">January 7, 2027</Fact>
            <Fact label="Deadline">
              March 19, 2027, at 11:59 p.m. Paris time
            </Fact>
            <Fact label="Screening">Mid-April 2027, Paris</Fact>
            <Fact label="Venue">To be announced</Fact>
          </div>
          <p>
            The AI Film Festival Europe (AIFFE) accepts films up to 15 minutes
            long, with a meaningful connection to Europe, its people, or its
            cultures.
          </p>
          <p>
            The festival is open to filmmakers worldwide. Artificial
            intelligence must be the primary filmmaking tool, although
            live-action footage can be incorporated.
          </p>
          <p>
            Films may be in any language, provided they include English
            subtitles or an English transcript.
          </p>
          <p>
            An important requirement: films must be published publicly on
            YouTube with the hashtag #SpecialForLeCinema and a tag for
            @lecinemafilms. The YouTube link is then submitted through the
            festival’s application form.
          </p>
          <p>
            Official festival page:{" "}
            <a
              href="https://lecinema.xyz/festivals/aiffe/"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              AIFFE — Le Cinéma
            </a>
          </p>
        </section>

        <section
          id="seoul"
          className="scroll-mt-24 space-y-2 border-t border-amber-800/40 pt-3"
        >
          <h3 className="text-base font-semibold text-[#f5f5f5]">
            7. Seoul International AI Film Festival — South Korea
          </h3>
          <div className="space-y-0.5">
            <Fact label="Final deadline">April 30, 2027</Fact>
            <Fact label="Festival dates">May 30–31, 2027</Fact>
            <Fact label="Location">enTravel, Gangnam, Seoul</Fact>
          </div>
          <p>
            The sixth Seoul International AI Film Festival (SIAFF) is accepting
            submissions through April 30, 2027, with earlier submission rounds also
            scheduled.
          </p>
          <p>
            One important distinction concerns the selection and screening
            process: an official selection does not automatically guarantee a
            physical screening.
          </p>
          <p>
            The awards ceremony doubles as the screening event. Physical
            screening is reserved for award-winning filmmakers whose directors
            attend the ceremony. The jury selects 10 films for the in-person
            screening.
          </p>
          <p>
            Submit:{" "}
            <a
              href="https://filmfreeway.com/SEOULINTERNATIONALAIFILMFESTIVAL"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Seoul International AI Film Festival — FilmFreeway
            </a>
          </p>
        </section>

        <section
          id="runway"
          className="scroll-mt-24 space-y-2 border-t border-amber-800/40 pt-3"
        >
          <h3 className="text-base font-semibold text-[#f5f5f5]">
            8. Runway AI Film Festival — United States and Japan
          </h3>
          <div className="space-y-0.5">
            <Fact label="Submission fee">Free</Fact>
            <Fact label="Deadline">April 5, 2027</Fact>
            <Fact label="Grand Prix">
              $50,000 plus 1,000,000 Runway credits
            </Fact>
          </div>
          <p>
            Runway’s film competition invites filmmakers to create original,
            AI-generated video stories running 3–10 minutes. Any genre is
            eligible.
          </p>
          <p>
            The film must use AI-generated video, with the terms referencing
            tools and capabilities comparable to Gen-4.5, Aleph 2.0, Act-Two,
            and Gen-4.
          </p>
          <p className="font-semibold text-[#f5f5f5]">Festival events:</p>
          <ul className="list-disc space-y-0.5 pl-5">
            <li>New York: June 10, 2027</li>
            <li>Tokyo: July 2, 2027</li>
            <li>Los Angeles: Date to be announced</li>
          </ul>
          <p>
            Films can be uploaded directly through a Runway account or
            submitted using a YouTube or Vimeo link. Entrants must also provide
            a short description of the AI techniques used.
          </p>
          <p>
            The competition homepage lists the deadline as April 5, 2027, at
            noon Eastern Time. The film terms close the form at 11:59:59 a.m.
            Eastern Time on April 5, 2027. The earlier time is the safer
            deadline to follow.
          </p>
          <p>
            Entrants must be at least 18 or meet the higher local age of
            majority, where applicable. Teams must submit through a single
            designated captain.
          </p>
          <Rights>
            Filmmakers retain ownership and grant Runway a perpetual license to
            display and edit submitted films, including for theatrical and
            streaming use. Submitted entries must remain in the form in which
            they were originally entered.
          </Rights>
          <p>
            The Grand Prix winner is expected to be announced on or around
            April 30, 2027.
          </p>
          <p>
            Festival website:{" "}
            <a
              href="https://aif.runway.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Runway AI Film Festival
            </a>
            <br />
            Official film terms:{" "}
            <a
              href="https://aif.runway.com/terms-film"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Competition Terms and Conditions
            </a>
          </p>
        </section>

        <p className="border-t border-amber-800/40 pt-3 text-[13px] leading-relaxed text-[#c4c4c4]">
          <span className="font-semibold text-amber-100/90">
            Editorial note:
          </span>{" "}
          Submission fees, deadlines, eligibility, and rights conditions are
          based on the information published by the organizers as of December
          15, 2026. Always consult the official festival rules and submission
          form for the latest requirements before submitting a film.
        </p>
          </div>
        </details>
      </div>
    </aside>
  );
}
