import { Hero } from "@/components/sections/Hero";
import { Circling } from "@/components/sections/Circling";
import { Find } from "@/components/sections/Find";
import { Bays } from "@/components/sections/Bays";
import { YourSpace } from "@/components/sections/YourSpace";
import { Exit } from "@/components/sections/Exit";
import { Faq } from "@/components/sections/Faq";
import { Headlight } from "@/components/motion/Headlight";

/**
 * "A day in the lot". Zones, top to bottom:
 *   1. Entry (#top)              hero                stage 1 ✓
 *   2. Circling (#circling)      the problem         stage 2 ✓
 *   3. Find (#find)              how it works        stage 2 ✓
 *   4. Bays (#bays)              verification        stage 3 ✓
 *   5. Your space (#your-space)  list your space     stage 3 ✓
 *   6. Exit (#download, #faq)    CTA, FAQ, footer    stage 4 ✓
 */
export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Circling />
      <Find />
      <Bays />
      <YourSpace />
      {/* Night zone: the exit ticket and the FAQ share one surface and one
          cursor headlight. The footer (app/layout.tsx) continues the night. */}
      <div data-nav-theme="night" className="relative isolate overflow-hidden bg-night text-night-text">
        <Headlight />
        <Exit />
        <Faq />
      </div>
    </main>
  );
}
