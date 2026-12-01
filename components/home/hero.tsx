"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/shared/photo";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import * as anime from "animejs";

const heroPhotos = [
  {
    src: "/images/menu/table-set.jpeg",
    alt: "Dining tables set for guests at Lolar Shon's Gourmet",
    title: "Table settings",
    width: 817,
    height: 1047,
  },
  {
    src: "/images/menu/gourmet-dining-new.jpeg",
    alt: "The dining space at Lolar Shon's Gourmet",
    title: "Lolar Shon's Gourmet",
    width: 828,
    height: 1017,
  },
];

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timeline = anime.createTimeline({
      defaults: {
        duration: 0.8,
        ease: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    });

    // Image: subtle gentle zoom (opacity stays at 1)
    timeline.add(
      heroRef.current.querySelectorAll("div.absolute.inset-0"),
      { scale: [0.95, 1], translateY: [10, 0] }
    );

    // Staggered text entrance: brand label, headline, tagline, CTA
    timeline.add(
      heroRef.current.querySelectorAll(
        "[data-hero-copy], div.mt-8.flex.flex-col.gap-3.sm\\:flex-row",
      ),
      { opacity: [0, 1], translateY: [20, 0] },
      0.15
    );

    return () => {
      timeline.reverse();
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:py-24">
        <div>
        <div className="text-center">
          <p data-hero-copy className="mb-3 text-xl font-medium tracking-[0.35em] text-champagne sm:text-2xl">
            WELCOME TO
          </p>
          <h1 data-hero-copy className="text-5xl leading-[1.1] font-bold text-brand sm:text-6xl lg:text-[3.25rem]">
            Lolar Shon&apos;s Gourmet
          </h1>
          <div className="mx-auto mt-5 h-1 w-80 max-w-full bg-champagne" aria-hidden="true" />
          <h2 data-hero-copy className="mt-4 font-sans text-3xl leading-tight font-bold text-champagne sm:text-4xl">
            Restaurant &amp; Hangout Spot
          </h2>
          <p data-hero-copy className="mt-8 font-sans text-xl leading-relaxed text-brand italic sm:text-2xl">
            Great Food. Great Vibes. Unforgettable Moments.
          </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/menu/food">Explore Our Menu</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>

        <div className="relative space-y-3">
          <video
            controls
            playsInline
            preload="none"
            poster="/images/menu/intro-pics.jpeg"
            aria-label="Introduction to Lolar Shon's Gourmet"
            className="aspect-video w-full rounded-xl object-cover shadow-lg"
          >
            <source src="/images/menu/passion.mp4" type="video/mp4" />
            Your browser does not support embedded videos.
          </video>
          <div className="grid grid-cols-2 gap-3">
            {heroPhotos.map((photo) => (
              <Dialog key={photo.src}>
                <DialogTrigger asChild>
                  <button type="button" aria-label={`View full image: ${photo.alt}`} className="block w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <Photo
                      src={photo.src}
                      alt={photo.alt}
                      aspect="aspect-[4/5]"
                      imgClassName="object-contain transition-transform duration-300 hover:scale-[1.02]"
                      sizes="(min-width: 1024px) 24vw, 50vw"
                    />
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-5xl">
                  <DialogTitle>{photo.title}</DialogTitle>
                  <DialogDescription>{photo.alt}</DialogDescription>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1024px) 80vw, 96vw"
                    className="max-h-[80dvh] w-full rounded-lg object-contain"
                  />
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
