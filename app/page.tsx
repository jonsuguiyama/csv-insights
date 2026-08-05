import { NavBar } from "@/components/landing/nav-bar";
import { Hero } from "@/components/landing/hero";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <NavBar />
      <main id="main-content" className="flex flex-1 flex-col">
        <Hero />
      </main>
    </div>
  );
}
