"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout564() {
  return (
    <section className="grid grid-cols-1 items-center gap-y-16 pt-16 md:pt-24 lg:grid-cols-2 lg:pt-0 scheme-1 alternate logo-alt">
      <div className="relative order-last size-full overflow-hidden lg:order-first lg:min-h-[80vh]">
        <img
          src="https://d1p38huyj6upaa.cloudfront.net/default-8.jpg"
          alt="Relume placeholder image"
          className="static size-full object-cover lg:absolute lg:inset-0"
        />
      </div>
      <div className="mx-[5%] sm:max-w-md md:justify-self-start lg:mr-[5vw] lg:ml-20">
        <p className="mb-3 font-semibold md:mb-4">Multiplayer</p>
        <h1 className="mb-5 text-h2 font-bold md:mb-6">
          Race in the grand prix championship
        </h1>
        <p className="mb-6 text-medium md:mb-8">
          Compete against drivers worldwide in real-time grand prix events.
          Build your reputation on the global leaderboard and claim your place
          among the elite.
        </p>
        <ul className="my-4 list-disc pl-5">
          <li className="my-1 self-start pl-2">
            <p>Championship mode</p>
          </li>
          <li className="my-1 self-start pl-2">
            <p>Live multiplayer racing</p>
          </li>
          <li className="my-1 self-start pl-2">
            <p>Global leaderboards</p>
          </li>
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
          <Button title="Explore" variant="secondary">
            Explore
          </Button>
          <Button
            title="Arrow"
            variant="link"
            size="link"
            iconRight={<ChevronRight />}
          >
            Arrow
          </Button>
        </div>
      </div>
    </section>
  );
}
