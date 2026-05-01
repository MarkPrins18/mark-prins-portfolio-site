"use client";
import Image from "next/image";
import { PrimaryButton, SecondaryButton } from "@/app/components/ui/Button";

export default function Hero() {
  const go = (id) => (e) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-20 px-6 md:px-10 pt-32 lg:pt-40 pb-16 lg:pb-20 items-start border-b border-faint"
    >
      <div>
        <h1
          className="font-playfair font-black leading-[1.1] lg:leading-none tracking-[-0.035em] text-ink opacity-0 animate-fadeUp [animation-delay:0.25s]"
          style={{ fontSize: "clamp(2.5rem, 8vw, 7.5rem)" }}
        >
          Websites die
          <br />
          gewoon <i className="font-bold text-mid not-italic italic">werken.</i>
        </h1>

        <p className="mt-8 md:mt-10 text-base md:text-[1.05rem] text-mid max-w-[520px] leading-[1.75] opacity-0 animate-fadeUp [animation-delay:0.45s]">
          Met een achtergrond in{" "}
          <span className="text-ink font-medium">PHP en WordPress</span> richt
          ik me op het technisch optimaliseren en onderhouden van online
          platformen. Ik zorg voor een stabiele basis waarbij een goed design en
          vindbaarheid voorop staan.
        </p>

        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center opacity-0 animate-fadeUp [animation-delay:0.6s]">
          <PrimaryButton href="#work" onClick={go("#work")}>
            Bekijk mijn werk
          </PrimaryButton>
          <SecondaryButton href="#contact" onClick={go("#contact")}>
            Contact opnemen →
          </SecondaryButton>
        </div>
      </div>

      <div className="border-t lg:border-t-0 pt-10 lg:pt-0 opacity-0 animate-[fadeIn_.8s_.7s_ease_forwards] mb-[-3rem]">
        <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg">
          <Image
            src="/pics/mark-prins.jpg"
            alt="Mark Prins"
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 45vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
