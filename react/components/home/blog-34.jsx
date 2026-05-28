"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Blog34() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1 alternate logo-alt">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto w-full max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4">Updates</p>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">Latest news</h2>
            <p className="text-medium">Stay current with Form 1 Racing</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
          <div className="flex size-full flex-col items-start justify-start text-start">
            <a href="#" className="mb-5 w-full md:mb-6">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-38.jpg"
                alt="Relume placeholder image 1"
                className="aspect-[3/2] size-full rounded-image object-cover"
              />
            </a>
            <div className="mb-3 flex w-full items-center justify-start md:mb-4">
              <Badge className="mr-4">Racing</Badge>
              <p className="inline text-small font-semibold">3 min read</p>
            </div>
            <a className="mb-2 flex justify-start text-start" href="#">
              <h2 className="text-h5 font-bold">
                New track added to championship season
              </h2>
            </a>
            <p>Experience the challenge of a brand new circuit</p>
            <Button
              title="Read"
              variant="link"
              size="link"
              iconRight={<ChevronRight className="text-scheme-text" />}
              className="mt-5 flex items-center justify-center gap-x-2 md:mt-6"
            >
              Read
            </Button>
          </div>
          <div className="flex size-full flex-col items-start justify-start text-start">
            <a href="#" className="mb-5 w-full md:mb-6">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-17.jpg"
                alt="Relume placeholder image 1"
                className="aspect-[3/2] size-full rounded-image object-cover"
              />
            </a>
            <div className="mb-3 flex w-full items-center justify-start md:mb-4">
              <Badge className="mr-4">Updates</Badge>
              <p className="inline text-small font-semibold">2 min read</p>
            </div>
            <a className="mb-2 flex justify-start text-start" href="#">
              <h2 className="text-h5 font-bold">
                Physics engine receives major refinement
              </h2>
            </a>
            <p>Improved handling and tire behavior across all vehicles</p>
            <Button
              title="Read"
              variant="link"
              size="link"
              iconRight={<ChevronRight className="text-scheme-text" />}
              className="mt-5 flex items-center justify-center gap-x-2 md:mt-6"
            >
              Read
            </Button>
          </div>
          <div className="flex size-full flex-col items-start justify-start text-start">
            <a href="#" className="mb-5 w-full md:mb-6">
              <img
                src="https://d1p38huyj6upaa.cloudfront.net/default-43.jpg"
                alt="Relume placeholder image 1"
                className="aspect-[3/2] size-full rounded-image object-cover"
              />
            </a>
            <div className="mb-3 flex w-full items-center justify-start md:mb-4">
              <Badge className="mr-4">Community</Badge>
              <p className="inline text-small font-semibold">4 min read</p>
            </div>
            <a className="mb-2 flex justify-start text-start" href="#">
              <h2 className="text-h5 font-bold">
                Championship tournament results announced
              </h2>
            </a>
            <p>See who dominated the latest competitive season</p>
            <Button
              title="Read"
              variant="link"
              size="link"
              iconRight={<ChevronRight className="text-scheme-text" />}
              className="mt-5 flex items-center justify-center gap-x-2 md:mt-6"
            >
              Read
            </Button>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <Button
            title="View all"
            variant="secondary"
            className="mt-12 md:mt-18 lg:mt-20"
          >
            View all
          </Button>
        </div>
      </div>
    </section>
  );
}
