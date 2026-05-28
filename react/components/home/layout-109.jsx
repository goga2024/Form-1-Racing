"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout109() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1 alternate logo-alt">
      <div className="container">
        <div className="mb-12 grid grid-cols-1 items-start justify-between gap-x-12 gap-y-5 md:mb-18 md:grid-cols-2 md:gap-x-12 md:gap-y-8 lg:mb-20 lg:gap-x-20">
          <div>
            <p className="mb-3 font-semibold md:mb-4">Physics</p>
            <h3 className="text-h2 font-bold">
              Hyper-realistic racing physics
            </h3>
          </div>
          <div>
            <p className="mb-5 text-medium md:mb-6">
              Every brake point matters. Every line through a corner counts. The
              machine responds exactly as it should, demanding precision and
              respect from those who dare to drive it.
            </p>
            <ul className="my-4 list-disc pl-5">
              <li className="my-1 self-start pl-2">
                <p>Tire degradation</p>
              </li>
              <li className="my-1 self-start pl-2">
                <p>Fuel management</p>
              </li>
              <li className="my-1 self-start pl-2">
                <p>Dynamic weather systems</p>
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
                iconRight={<ChevronRight className="text-scheme-text" />}
              >
                Arrow
              </Button>
            </div>
          </div>
        </div>
        <img
          src="https://d1p38huyj6upaa.cloudfront.net/default-20.jpg"
          className="w-full rounded-image object-cover"
          alt="Relume placeholder image"
        />
      </div>
    </section>
  );
}
