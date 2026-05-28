"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header113() {
  return (
    <section className="relative px-[5%] scheme-1 alternate logo-alt">
      <div className="container flex max-h-[60rem] min-h-svh">
        <div className="py-16 md:py-24 lg:py-28">
          <div className="relative z-10 grid h-full auto-cols-fr grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
            <div className="flex flex-col justify-start md:justify-end">
              <h1 className="text-h1 font-bold text-white">
                Push your limits on the track
              </h1>
              <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
                <Button title="Buy now" variant="alternate">
                  Buy now
                </Button>
                <Button title="Learn more" variant="secondary-alt">
                  Learn more
                </Button>
              </div>
            </div>
            <div className="flex flex-col justify-end md:justify-normal">
              <p className="text-medium text-white">
                Feel the weight of every turn. Master the machine. Race against
                the world's best drivers in Form 1 Racing.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src="https://d1p38huyj6upaa.cloudfront.net/background-7.jpg"
          className="size-full object-cover"
          alt="Relume placeholder background image"
        />
        <div className="absolute inset-0 bg-neutral-darkest/50" />
      </div>
    </section>
  );
}
