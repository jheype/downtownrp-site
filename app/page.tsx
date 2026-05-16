import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/sections/hero-section'
import { IdentitySection } from '@/components/sections/identity-section'
import { LauncherSection } from '@/components/sections/launcher-section'
import { CitySystems } from '@/components/sections/city-systems'
import { VipSection } from '@/components/sections/vip-section'
import { PathsSection } from '@/components/sections/paths-section'
import { GallerySection } from '@/components/sections/gallery-section'
import { DiscordCTA } from '@/components/sections/discord-cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <IdentitySection />
      <LauncherSection />
      <CitySystems />
      <VipSection />
      <PathsSection />
      <GallerySection />
      <DiscordCTA />
      <Footer />
    </main>
  )
}