"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Marquee from "../../ui/Marquee";
import Reveal from "../../animation/Reveal";
import { fetchPublicClients, type ClientLogoItem } from "@/lib/clients-api";
import { fetchHomeSectionsConfig } from "@/lib/home-api";

const DEFAULT_CLIENTS = [
  { name: "The Murtiwala", logo: "https://sumitdevtech.com/assets/images/clients/themurtiwala.png" },
  { name: "Bsix Engineering", logo: "https://sumitdevtech.com/assets/images/clients/bsix.png" },
  { name: "Doctor Bawa", logo: "https://sumitdevtech.com/assets/images/clients/doctorbawa.png" },
  { name: "Melet Foods", logo: "https://sumitdevtech.com/assets/images/clients/melet.png" },
  { name: "Uss Pest Control", logo: "https://sumitdevtech.com/assets/images/clients/usspest.png" },
];

function LogoCard({ name, logo }: { name: string; logo: string }) {
  return (
    <div className="grid h-20 w-48 shrink-0 place-items-center rounded-2xl border border-line bg-white p-4 shadow-2xs transition duration-300 hover:border-orange-200 hover:shadow-md">
      <Image
        src={logo}
        alt={name}
        width={140}
        height={50}
        unoptimized
        className="max-h-12 w-auto object-contain"
      />
    </div>
  );
}

export default function ClientsMarquee() {
  const [list, setList] = useState<{ name: string; logo: string }[]>(DEFAULT_CLIENTS);
  const [heading, setHeading] = useState("Trusted by 500+ businesses across the world");

  useEffect(() => {
    fetchHomeSectionsConfig().then((cfg) => {
      if (cfg?.clientsSection?.title) setHeading(cfg.clientsSection.title);
    });
    fetchPublicClients().then((items) => {
      if (items && items.length > 0) {
        setList(items.map((c) => ({ name: c.name, logo: c.logo })));
      }
    });
  }, []);

  const half = Math.ceil(list.length / 2);

  return (
    <section className="overflow-hidden py-20 md:py-24 bg-white">
      <Reveal>
        <p className="mb-10 px-6 text-center text-sm font-semibold uppercase tracking-[0.16em] text-muted">
          {heading}
        </p>
      </Reveal>
      <div className="space-y-4">
        <Marquee>
          {list.slice(0, half).map((c, i) => (
            <LogoCard key={`${c.name}-${i}`} {...c} />
          ))}
        </Marquee>
        <Marquee reverse>
          {list.slice(half).map((c, i) => (
            <LogoCard key={`${c.name}-${i}`} {...c} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
