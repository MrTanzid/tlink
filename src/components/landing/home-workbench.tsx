"use client";

import * as React from "react";
import { HeroShortener } from "@/components/links/hero-shortener";
import { RoutingSpecimen } from "@/components/landing/routing-specimen";

export function HomeWorkbench() {
  const [draftDestination, setDraftDestination] = React.useState("");
  const [createdShort, setCreatedShort] = React.useState<string | undefined>(undefined);
  const [createdTarget, setCreatedTarget] = React.useState<string | undefined>(undefined);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
      <div className="lg:col-span-7 min-w-0 space-y-5">
        <div className="space-y-2.5">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.05rem] font-bold tracking-[-0.03em] text-foreground leading-[1.08] text-balance">
            Permanent short links, vector QR codes, and real-time click routing.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-[60ch] leading-relaxed text-pretty">
            Create unlimited short URLs with HTTP 307 redirects, export print-ready SVG QR codes without watermarks, and measure city-level clicks with zero redirect cookies.
          </p>
        </div>

        <HeroShortener
          onDestinationChange={(val) => setDraftDestination(val)}
          onShortLinkCreated={(shortUrl, dest) => {
            setCreatedShort(shortUrl);
            setCreatedTarget(dest);
          }}
        />

        <dl className="grid grid-cols-3 gap-3 sm:gap-4 pt-2 border-t border-border text-xs">
          <div>
            <dt className="text-muted-foreground">Redirect protocol</dt>
            <dd className="font-mono font-semibold text-foreground mt-0.5">HTTP 307</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Redirect cookies</dt>
            <dd className="font-mono font-semibold text-foreground mt-0.5 tabular-nums">0 cookies</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">QR exports</dt>
            <dd className="font-mono font-semibold text-foreground mt-0.5">SVG &amp; PNG</dd>
          </div>
        </dl>
      </div>

      <div className="lg:col-span-5 min-w-0">
        <RoutingSpecimen
          previewShortUrl={createdShort}
          previewDestinationUrl={createdTarget || draftDestination}
        />
      </div>
    </div>
  );
}
