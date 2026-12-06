type Props = {
  className?: string;
};

/** Change this when the catalog note is rewritten. About uses the same date. */
export const CATALOG_AS_OF_LABEL = "December 6, 2026";

const lead = "font-bold text-[#f5f5f5]";
const link =
  "font-medium text-[#e11d48] underline-offset-2 hover:underline";

/**
 * Thin catalog chrome for time-sensitive filmmaker news.
 * December 6, 2026: the note is the Gods Don't Give Gifts premiere.
 * Order: a short introduction, how they made it, then the crew and showtimes.
 */
export function CatalogFreshnessNotice({ className = "" }: Props) {
  return (
    <aside
      className={`rounded-2xl border border-amber-800/45 bg-amber-950/25 px-4 py-3 text-left ${className}`}
    >
      <p className="text-[11px] font-semibold tracking-[0.14em] text-amber-200/85">
        <span className="uppercase">Catalog note</span>
        <span> · {CATALOG_AS_OF_LABEL}</span>
      </p>
      <div className="mt-1.5 space-y-3 text-sm leading-relaxed text-[#d1d5db]">
        <p>
          <em>Gods Don&apos;t Give Gifts</em> opened in U.S. theaters on
          December 4. The R-rated science-fiction film runs 1 hour and 44
          minutes. Directed by <strong className={lead}>Zack London</strong>,
          known online as <strong className={lead}>Gossip Goblin</strong>, it
          is an unusual experiment in feature filmmaking.{" "}
          <strong className={lead}>London</strong>{" "}
          developed the film&apos;s visual world and directed its creation,
          using AI tools to generate and animate imagery as part of a process
          shaped by a largely human creative team.
        </p>
        <p>
          Set in Niiro Cradle, a dark futuristic city where consciousness can
          move between bodies and memories can be bought and sold, the film
          explores identity, human nature, and the consequences of technological
          progress. It tells four stories in a visually distinctive world that{" "}
          <strong className={lead}>London</strong> developed over several years. The result raises a question
          that goes beyond this particular film: can AI become a new cinematic
          medium without replacing the human imagination behind it?
        </p>
      </div>
      <details className="group mt-3 [&:not([open])>:not(summary)]:hidden [&_summary::-webkit-details-marker]:hidden">
        <summary className="cursor-pointer list-none text-sm font-medium text-amber-200/90 marker:content-none">
          <span className="underline-offset-2 group-open:hidden hover:underline">
            Expand
          </span>
          <span className="hidden underline-offset-2 group-open:inline hover:underline">
            Collapse
          </span>
        </summary>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#d1d5db]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200/85">
          How they made it
        </p>
        <p>
          The film grew out of a creative partnership between{" "}
          <strong className={lead}>London</strong> and co-writer{" "}
          <strong className={lead}>Jacob Batchelor</strong>, who have worked
          together for about ten years. Their process often begins with a
          drawing: <strong className={lead}>London</strong> sketches a
          creature, <strong className={lead}>Batchelor</strong> imagines what
          happens to it, and a story develops from there. Two of the four
          stories had already appeared as the shorts <em>The Patchwright</em>{" "}
          and <em>Pomegranate</em>.
        </p>
        <p>
          About 31 people worked on the film over nearly a year.{" "}
          <strong className={lead}>London</strong> financed the production
          himself, although he has never disclosed the budget. In an interview
          with{" "}
          <a
            href="https://filmthreat.com/features/the-first-ai-animated-feature-film-in-theaters-gods-dont-give-gifts-director-zack-london-talks-about-the-future-of-cinema/"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Film Threat
          </a>
          , he described the cost as relatively small, meaning the film would
          not need a major box-office return to break even.{" "}
          <strong className={lead}>London</strong> estimated that a conventional
          studio production would have cost around $150 million, and that a
          studio would likely have turned it down. In a{" "}
          <a
            href="https://x.com/Gossip_Goblin/status/2123095356506325436"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            November 18 behind-the-scenes video
          </a>
          , <strong className={lead}>London</strong> shows how the film came
          together without identifying which tools were used for individual
          shots.
        </p>
        <p>
          Much of the raw imagery begins in Midjourney, which{" "}
          <strong className={lead}>London</strong>{" "}
          uses to explore textures,
          colors, lighting, and individual visual elements. But a generated
          image rarely makes it to the screen intact. The team uses Nano
          Banana, Google&apos;s image-generation and editing tool, alongside
          Seedream and ChatGPT&apos;s image tools to isolate, modify, and
          develop individual visual elements. They then combine and refine the
          elements, often in Photoshop, until the characters and environments
          match <strong className={lead}>London</strong>&apos;s original
          designs.
        </p>
        <p>
          Once a still image is finished, Seedance turns it into a moving shot.
          The team previously used Kling for this stage, but{" "}
          <strong className={lead}>London</strong> switched to Seedance this
          year, saying he preferred the quality of its motion. At the busiest
          point, <strong className={lead}>London</strong> put the number of
          tools at about 24. The film was edited in DaVinci Resolve, with film
          grain added over the final images.
        </p>
        <p>
          The amount of manual work becomes particularly clear in the design of
          an interrogation room. <strong className={lead}>London</strong>{" "}
          explains that a simple prompt such as &quot;give me an interrogation
          room&quot; tends to produce the same familiar image: bare concrete
          walls, fluorescent lighting, a two-way mirror, and a metal table.
          Lead visual designer{" "}
          <strong className={lead}>Manuel Mac Donnell</strong>, together with
          animators <strong className={lead}>Benjamín Muñoz Alonso</strong> and{" "}
          <strong className={lead}>Alberto Alepuz Fernandez</strong>, designed
          something quite different. In their version, the agents observe the
          interrogation from a glass dome above the room.
        </p>
        <p>
          Creating that environment required thousands of generated images. The
          team selected the strongest individual elements and assembled them
          into a single, coherent set. Costumes were developed in much the same
          way: the jewelry came from one image, the top of the dress from another, and
          the hairstyle from a third. The finished designs were carefully
          constructed rather than simply accepted from an image generator.
        </p>
        <p>
          Cinematographer <strong className={lead}>Alexandru Mihai</strong>{" "}
          determines what each moment should
          communicate, where the camera should be positioned, and how the
          dialogue should play before a shot is generated. The results often
          need repeated adjustments. A character may look in the wrong
          direction, move a hand at the wrong moment, or appear on the wrong
          side of the room. Prompts must account for camera movement, timing,
          and pauses.
        </p>
        <p>
          Editor <strong className={lead}>Răzvan Ilinca</strong>{" "}
          may keep around twenty versions of a single shot, trying different takes until the
          character&apos;s mouth movements match the actor&apos;s dialogue.
          Sound designer <strong className={lead}>Marian Bălan</strong> adds
          another layer of work. Generated characters do not automatically
          produce convincing footsteps, clothing sounds, or the small noises of
          objects being handled, so these details have to be recorded and added
          separately.
        </p>
        <p>
          The sound team spent four days in Stockholm mixing the film for
          theatrical presentation. Composer{" "}
          <strong className={lead}>Anne-Sophie Versnaeyen</strong>{" "}
          also made
          deliberate choices about the emotional tone of the score, sometimes
          placing a lighter viola beneath a dark scene to reflect the
          character&apos;s perspective.
        </p>
        <p>
          Producer <strong className={lead}>Edward Saatchi</strong> took the film
          to theaters using a strategy similar to the one{" "}
          <strong className={lead}>Mark Fischbach</strong> used for{" "}
          <em>Iron Lung</em>: build an audience online first, then bring the
          project to cinemas. By the time the film reached theaters,{" "}
          <strong className={lead}>London</strong> had already built an audience
          through his YouTube work.
        </p>
        <p className="pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200/85">
          The Academy and the animation debate
        </p>
        <p>
          Before that release, the filmmakers submitted{" "}
          <em>Gods Don&apos;t Give Gifts</em> for consideration in the Animated
          Feature category. On November 23, the Academy announced its{" "}
          <a
            href="https://press.oscars.org/news/animated-documentary-and-international-feature-films-eligible-99th-oscarsr-announced"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            list of 38 eligible films
          </a>{" "}
          for the 99th Oscars. <em>Gods Don&apos;t Give Gifts</em> was not
          among them.{" "}
          <a
            href="https://www.indiewire.com/news/breaking-news/ai-film-gods-dont-give-gifts-ineligible-oscars-1235230159/"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            IndieWire
          </a>{" "}
          reported that the Animation Branch Executive Committee determined the
          film did not meet the Academy&apos;s definition of animation. The
          committee has not published a separate explanation of that decision.
        </p>
        <p>
          <a
            href="https://www.oscars.org/sites/oscars/files/2026-05/99th%20Animated%20Feature%20Rules.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Rule Seven
          </a>{" "}
          says an animated film is one in which characters or objects are given
          the illusion of life through movement created &quot;by any human
          means,&quot; and describes animation as &quot;the craft of human
          creation and manipulation of images to produce a performance from
          inanimate objects.&quot; At least 75 percent of the running time,
          excluding opening and end credits, must contain animation of the
          primary subjects. London&apos;s team designed the characters,
          assembled the visual elements, and directed the production. The
          movement was generated with AI tools. The published rule is the
          requirement on record. It is not, by itself, a statement of why this
          film was left off the list.
        </p>
        <p>
          Producer Edward Saatchi initially said the filmmakers would appeal,
          citing Richard Linklater&apos;s <em>Apollo 10½</em>.{" "}
          <a
            href="https://www.indiewire.com/news/breaking-news/ai-film-gods-dont-give-gifts-ineligible-oscars-1235230159/"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            IndieWire
          </a>{" "}
          reported that film was first ruled ineligible and later accepted on
          appeal. Saatchi later said the team respected the Academy&apos;s
          decision. He also told IndieWire the film was submitted for Best
          Director, Adapted Screenplay, Visual Effects, and Sound. It was not
          among the 20 films on the visual-effects shortlist.
        </p>
        <p>
          The Academy&apos;s{" "}
          <a
            href="https://www.oscars.org/sites/oscars/files/2026-05/99th_oscars_complete_rules.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            general rules
          </a>{" "}
          do not impose an automatic ban on AI-assisted filmmaking. They say
          generative tools neither help nor harm a nomination, and that the
          Academy may ask how the tools were used and how much of the
          authorship was human.
        </p>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#d1d5db]">
        <span className="font-medium text-[#f5f5f5]">
          The people behind the film.{" "}
        </span>
          The production brought together artists, writers, performers, and
          technicians, each responsible for a different part of the process.
      </p>
      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#d1d5db]">
        <li>
          <strong className={lead}>Zack London — Director and co-writer.</strong>{" "}
          Created the world, designed its visual language, and directed the
          performances.
        </li>
        <li>
          <strong className={lead}>Jacob Batchelor — Co-writer.</strong>{" "}
          Developed London&apos;s drawings into the film&apos;s four stories.
        </li>
        <li>
          <strong className={lead}>Edward Saatchi — Producer, Fable.</strong>{" "}
          Helped bring the project from YouTube to theatrical release.
        </li>
        <li>
          <strong className={lead}>
            Manuel Mac Donnell — Lead visual designer.
          </strong>{" "}
          Selected, combined, and refined generated images to create the
          film&apos;s distinctive environments and costumes.
        </li>
        <li>
          <strong className={lead}>
            Alexandru Mihai — Cinematographer and animation lead.
          </strong>{" "}
          Established the camera positions, blocking, and visual composition
          before shots were generated.
        </li>
        <li>
          <strong className={lead}>
            Benjamín Muñoz Alonso and Alberto Alepuz Fernandez — Animators.
          </strong>{" "}
          Refined the generated imagery, pushing it beyond the tools&apos;
          default results.
        </li>
        <li>
          <strong className={lead}>
            Răzvan Ilinca — Editor and post-production supervisor.
          </strong>{" "}
          Selected and assembled the takes, correcting mismatches between the
          characters&apos; movements and recorded dialogue.
        </li>
        <li>
          <strong className={lead}>
            Marian Bălan — Sound designer, mixer, and Foley artist.
          </strong>{" "}
          Created the footsteps, clothing, and object sounds, and completed the
          theatrical sound mix.
        </li>
        <li>
          <strong className={lead}>
            Anne-Sophie Versnaeyen — Composer.
          </strong>{" "}
          Contributed viola and percussion.
        </li>
        <li>
          <strong className={lead}>
            Mathilda Skonare Kåverud — Composer.
          </strong>{" "}
          Wrote the organ music for the garden scenes.
        </li>
        <li>
          <strong className={lead}>
            Juan Torán, Nikita Andrei Dembinski, and Sebastian Furrer —
            Composers.
          </strong>{" "}
          Contributed to the film&apos;s score, performed by human musicians.
        </li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[#d1d5db]">
        The voice cast includes <strong className={lead}>Victor Tapia</strong>{" "}
        as the Patchwright, <strong className={lead}>Ben Kersley</strong> as
        Caen and Coach Aldo, <strong className={lead}>Sam Dale</strong> as
        Knock, Alfred, and the Court Vizier,{" "}
        <strong className={lead}>Oscar Merry</strong> as a scrap rat and a ship
        captain, <strong className={lead}>Ayça Özkan</strong> as a scrap rat
        and a belly dancer, and{" "}
        <strong className={lead}>Oyinkasola Yusuff</strong> as a police
        officer. <strong className={lead}>Mark Lewis</strong> and{" "}
        <strong className={lead}>Mike Majlak</strong> are also credited.{" "}
        <strong className={lead}>Grimes</strong> records a cameo in her own
        voice.
      </p>

      <p className="mt-3 text-sm font-medium text-[#f5f5f5]">
        Current and upcoming screenings
      </p>
      <ul className="mt-1.5 space-y-1.5 text-sm leading-relaxed text-[#d1d5db]">
        <li>
          <strong className={lead}>Los Angeles.</strong> Laemmle NoHo 7, 5240
          Lankershim Boulevard, North Hollywood, through December 10. It opened
          December 4. Showtimes are 1:30, 4:30, and 7:10 p.m. At the time of
          writing, Laemmle NoHo 7 is the only theater with a publicly listed
          regular engagement.{" "}
          <a
            href="https://www.laemmle.com/film/gods-dont-give-gifts"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Laemmle tickets
          </a>
          .
        </li>
        <li>
          <strong className={lead}>New York.</strong>{" "}
          A fan screening at AMC
          Empire 25, 234 West 42nd Street, on December 10. Doors at 6:30 p.m.,
          the film at 7:00 p.m., then a Q&amp;A with Zack London.
        </li>
        <li>
          <strong className={lead}>January 22, 2027.</strong> The announced
          wide-release date. London and international distributor AGC have said
          the film will open that day in the United States and overseas. That is
          an announced release date, not a list of confirmed theater bookings.{" "}
          <a
            href="https://screenings.godsdontgivegifts.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Request a screening
          </a>
          ,{" "}
          <a
            href="https://godsdontgivegifts.com"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            the film site
          </a>
          ,{" "}
          <a
            href="https://www.fandango.com/gods-dont-give-gifts-2027-247664/movie-overview"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Fandango
          </a>
          .
        </li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[#d1d5db]">
        Whether or not <em>Gods Don&apos;t Give Gifts</em> succeeds as a
        conventional cinematic experience, it represents an interesting moment
        in the evolution of filmmaking. The film demonstrates that AI can
        generate images and movement, but turning those elements into a
        coherent cinematic world still requires artistic judgment, direction,
        and collaboration. Perhaps its real significance lies not in what AI
        can make on its own, but in what human filmmakers can make with it.
      </p>
      </details>
    </aside>
  );
}
