type Props = {
  className?: string;
};

/** Change this when the catalog note is rewritten. About uses the same date. */
export const CATALOG_AS_OF_LABEL = "November 30, 2026";

const lead = "font-bold text-[#f5f5f5]";

/**
 * Thin catalog chrome for time-sensitive filmmaker news.
 * Rewrite when a new flagship replaces Kling 4.0 as the public default.
 * The briefing uses a plain disclosure so the click opens and closes it.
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
      <p className="mt-1.5 text-sm leading-relaxed text-[#d1d5db]">
        Plan the shot on Kling 4.0. One take can last 30 seconds, and you can
        finish the keeper in 4K. Use Flash when you only need a rough draft.
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#d1d5db]">
        <span className="font-medium text-[#f5f5f5]">Which clip looks better: </span>
        For sound, Seedance 2.5 and Utopai X are even. For a fight, a dance, or
        a change of light, Kling 4.0 still looks stronger.
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#d1d5db]">
        <span className="font-medium text-[#f5f5f5]">Finished films: </span>
        The shorts that won this fall used more than one tool. Robert Gaudette
        wrote <em>A Face Only A Mother Could Love</em> himself, then made the
        picture with Grok, Nano Banana, and Seedance.
      </p>

      <details className="group mt-3 [&:not([open])>:not(summary)]:hidden">
        <summary className="cursor-pointer list-none text-sm font-medium text-[#e11d48] underline-offset-2 marker:content-none hover:underline [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Read the briefing</span>
          <span className="hidden group-open:inline">Hide the briefing</span>
        </summary>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#d1d5db]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200/85">
          The tools
        </p>
        <p>
          <strong className={lead}>Kling 4.0.</strong> This is the one to plan
          on. A big move holds, and one take can last 30 seconds. You can
          attach reference pictures, and mark moments where the action or the
          camera should change. Finish the keeper in 4K, with richer color if
          you want it. That finish costs extra. Flash is the rough draft:
          shorter, softer, and cheaper. Kling Image 4.0 is the still. If you
          run Kling inside Runway, that copy is 20 percent off through
          November 30, then full price. There is no Kling 5.
        </p>
        <p>
          <strong className={lead}>Pika H3 Flex.</strong> On pika.art. A faster
          way to make a short clip, and you can finish it sharp, up to 4K, on
          Pika&apos;s site. You can also download it and run it yourself. Pika 2.5 is the older short clip. Flex comes from MiniMax,
          which is still in a copyright fight.
        </p>
        <p>
          <strong className={lead}>Omni Flash 1.2.</strong> Google&apos;s
          current video tool. A clip runs 3 to 15 seconds, with sound, and you
          can ask for a change in the next message instead of starting over.
          In Flow, the older Omni leaves on December 5. If your software calls
          Google directly, that older one switches over to this one on
          December 3. The old &quot;make it longer&quot; button already shut
          off. Lengthen the clip inside Omni.
        </p>
        <p>
          <strong className={lead}>Veo 3.1.</strong> In Flow, Lite is the cheap
          short clip: 4, 6, or 8 seconds. Fast and Quality leave Flow on
          December 5. If a tool on your show calls Google Cloud, those
          versions stay until May 4, 2027. The old test connection is already
          off. Point it at Omni.
        </p>
        <p>
          <strong className={lead}>Seedance 2.5.</strong> Open it in Dreamina,
          CapCut, or Doubao. About 30 seconds, with sound. Make a cheap draft
          first, then pay for the sharp 4K version. Seedance is still in a
          copyright fight. For sound, it ties Utopai X at the top.
        </p>
        <p>
          <strong className={lead}>Vidu.</strong> Start from a still, or from
          reference pictures. Up to 16 seconds, with dialogue, and you can
          finish it sharp. The older Vidu is still there when you only have a
          written prompt, or a first frame and a last frame. The 30 percent
          discount ends November 30. After that, you pay the regular price.
        </p>
        <p>
          <strong className={lead}>FLUX 3 Max.</strong> Use it to try the move.
          A take can run about 20 seconds. The cheap opening price is over, so
          you pay the current rate. Keep the shot you like on FLUX 3 Video or
          Kling.
        </p>
        <p>
          <strong className={lead}>Higgsfield.</strong> Cinema Studio lets you
          pick the camera, the lens, and the color. A studio shot runs about
          30 seconds. Use the longer path when the piece has to run past a
          minute. <em>Listen to Meh</em>, from Purga Studio in Argentina, won
          the $500,000 first prize at Higgsfield&apos;s own festival because
          the whole film was made in Cinema Studio. Short Drama, still in
          testing, turns a finished script into a series in the same place.
        </p>
        <p>
          <strong className={lead}>Grok 1.5 Lite.</strong> Cheap and fast, from
          1 to 15 seconds, with sound. Use Lite to try ideas. Use the full 1.5
          for the take you keep.
        </p>
        <p>
          <strong className={lead}>Luma.</strong> Save the face, the clothes,
          the logo, and the type once. Then call that character back so the
          next shot matches. Ray3.2 still makes the clip. Relight still changes
          the light on a shot you already have.
        </p>
        <p>
          <strong className={lead}>OpusClip 4.0.</strong> Drop in a raw take
          and get a video you can post. In one pass it adds captions, cleans
          the speech, lays in extra pictures, and cuts the transitions. It can
          rewrite the first 3 seconds so people stop scrolling, and it can
          animate a name, a number, or a date you say on camera. Save that edit
          and run it again in one click. The partner link is 40% off the first
          month of Monthly Pro.
        </p>
        <p>
          <strong className={lead}>invideo Editor and Adapts.</strong> Editor
          builds a first cut from the script, then puts effects and sound on a
          timeline you can still change by hand. On some plans, ChatGPT or
          Claude can apply your notes for you. Adapts takes one approved master
          and makes other languages, shorter cuts, and the shape each platform
          needs. Watch each version before you deliver it. The partner link is
          50% off eligible yearly personal plans. The price on that page is the
          one for your country.
        </p>

        <p className="pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200/85">
          Stills, sound, hubs, rights
        </p>
        <p>
          <strong className={lead}>Stills.</strong> Start with Nano Banana 2.1.
          The older Nano Banana 2 is still available, and Google has not said
          when it goes away. Pro is the slower, more careful pass. Seedream 5.5
          is the one for edits, words you can read, and cutouts. Use Seedream
          5.0 Pro when the file itself has to be 4K. FLUX 3 Image Klein runs
          on your own computer, and it can place something in the shot. Use
          Ideogram 4.5 when the frame has to be read: a title, a poster, a
          street sign. GPT Image, inside ChatGPT, is for a concept frame.
        </p>
        <p>
          <strong className={lead}>Sound of the picture.</strong> Mirelo can
          take a cut up to 10 minutes, keep the dialogue, take off a music bed
          you did not ask for, and lay in effects and room tone. ElevenLabs
          can do the same kind of pass and hand you separate tracks for the
          mix. VEED can dub a finished video into another language, keep each
          person&apos;s voice, and match the mouth.
        </p>
        <p>
          <strong className={lead}>Hubs.</strong> Higgsfield, Firefly, OpenArt,
          and Krea are rooms that run other companies&apos; tools. The Hub
          badge means that. The picture still depends on which tool you pick
          inside the room.
        </p>
        <p>
          <strong className={lead}>Runway.</strong> Gen-4.5 is still their main
          video tool. A newer generation has not shipped. On a paid plan, App
          Studio can turn a workflow you built into a small app. Other people
          run it on their own credits.
        </p>
        <p>
          <strong className={lead}>Firefly.</strong> An assistant now works
          across Firefly. You can also assemble a short cut on one timeline,
          trim it, split it, and regenerate a piece. That timeline is still in
          testing. A phone tool that makes an editable first cut from a camera
          roll is a private test.
        </p>
        <p>
          <strong className={lead}>Rights.</strong> Firefly and Moonvalley
          Marey say they trained on material they have the rights to. Seedance,
          MiniMax, and Wan are still in copyright fights. For the{" "}
          <strong className={lead}>99th Academy Awards</strong>, a person has
          to give the performance, and a person has to write the screenplay.
          Sound, effects, and the other crafts may use these tools. Using them
          does not help or hurt a nomination. The Academy can ask how you used
          them.{" "}
          <a
            href="https://www.oscars.org/sites/oscars/files/2026-05/99th_oscars_complete_rules.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#e11d48] underline-offset-2 hover:underline"
          >
            99th Academy Awards rules (PDF)
          </a>
        </p>
        <p className="pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200/85">
          Finished films
        </p>
        <p>
          <strong className={lead}>Robert Gaudette, </strong>
          <em>A Face Only A Mother Could Love</em>, about 8 minutes. He wrote
          the story first. Grok, Nano Banana, and Seedance made the picture,
          with no budget for a cast or a crew. It won Runway&apos;s top prize,
          the Reply festival in Venice on September 6, and best short in London
          on November 8.
        </p>
        <p>
          <strong className={lead}>Jiaze Li, </strong>
          <em>Website</em>, 11 minutes. Same Venice weekend, it won the studios
          prize and the audience vote. He gave each tool one job. Veo for the
          long science-fiction shots. Runway for effects. Kling when people
          interact. Seedance to keep the look and the pace. He also built
          3D scenes and a website as part of the film. The reported budget was
          about 50,000 yuan.
        </p>
        <p>
          <strong className={lead}>Hal Watmough, </strong>
          <em>The Trials</em>, 33 minutes. The first film in season 2 of Wonder
          Studios&apos; Beyond the Loop, and best feature in London on
          November 8. Most of the picture is Seedance, with Kling next to it.
          The stills came from Nano Banana.
        </p>
        <p>
          <strong className={lead}>Purga Studio, </strong>
          <em>Listen to Meh</em>, about 5 minutes, directed by Martín Montes de
          Oca. A comedy with no dialogue. They made the whole film inside
          Higgsfield Cinema Studio and won that festival&apos;s $500,000 first
          prize, announced November 1. The studio had already won a Bronze
          Lion at Cannes for an ad.
        </p>
        <p>
          <strong className={lead}>Lucas Levitan and Fabián Jiménez, </strong>
          <em>Little Mes</em>, about 4 minutes, from Salad Collective. A
          finalist in Venice, and a merit at Runway. Kling and Veo for the
          picture, Seedance beside them, and Suno for the music.
        </p>
        </div>
      </details>
    </aside>
  );
}
