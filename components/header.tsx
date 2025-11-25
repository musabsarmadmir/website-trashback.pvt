import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="TrashBack home">
            <img src="/logo.png" alt="TrashBack logo" className="w-10 h-10 object-contain rounded" />
          </Link>
          <span className="font-bold text-lg text-foreground">TrashBack</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#how-it-works" className="text-sm text-foreground/70 hover:text-foreground transition">
            How It Works
          </Link>
          <Link href="#incentives" className="text-sm text-foreground/70 hover:text-foreground transition">
            Incentives
          </Link>
          <Link href="#impact" className="text-sm text-foreground/70 hover:text-foreground transition">
            Impact
          </Link>
          <Link href="#pricing" className="text-sm text-foreground/70 hover:text-foreground transition">
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            Login
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/90">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  )
}
