"use client";

import { Header } from "@/components/romish/header";
import { ScrollProgress } from "@/components/romish/scroll-progress";
import { Hero } from "@/components/romish/hero";
import { Marquee } from "@/components/romish/marquee";
import { Profile } from "@/components/romish/profile";
import { Ventures } from "@/components/romish/ventures";
import { Service } from "@/components/romish/service";
import { Connect } from "@/components/romish/connect";
import { Footer } from "@/components/romish/footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Profile />
        <Ventures />
        <Service />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}
