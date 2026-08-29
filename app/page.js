import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-sand-50 font-body text-ink">
      <NavBar />
      <Hero />
      <SiteFooter />
    </main>
  );
}
