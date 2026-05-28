"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Cta65_1() {
  return (
    <section className="scheme-1 alternate logo-alt">
      <div className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="mb-5 text-h2 font-bold md:mb-6">
            Join the racing community
          </h2>
          <p className="text-medium">
            Connect with drivers and stay updated on everything
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
            <Button title="Subscribe">Subscribe</Button>
            <Button title="Later" variant="secondary">
              Later
            </Button>
          </div>
        </div>
      </div>
      <div>
        <img
          src="https://d1p38huyj6upaa.cloudfront.net/default-16.jpg"
          className="size-full rounded-image object-cover"
          alt="Relume placeholder image"
        />
      </div>
    </section>
  );
}
