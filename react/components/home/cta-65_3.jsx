"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Cta65_3() {
  return (
    <section className="scheme-1 alternate logo-alt">
      <div className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="mb-5 text-h2 font-bold md:mb-6">
            Own the track today
          </h2>
          <p className="text-medium">
            Form 1 Racing awaits. Purchase now and start racing
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
            <Button title="Buy">Buy</Button>
            <Button title="Browse" variant="secondary">
              Browse
            </Button>
          </div>
        </div>
      </div>
      <div>
        <img
          src="https://d1p38huyj6upaa.cloudfront.net/default-12.jpg"
          className="size-full rounded-image object-cover"
          alt="Relume placeholder image"
        />
      </div>
    </section>
  );
}
