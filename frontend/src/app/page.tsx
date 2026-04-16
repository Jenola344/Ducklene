import Link from "next/link"
import { ArrowRight, ShieldCheck, Wallet, Search, Code2, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-brand/20">D</div>
          <span className="text-2xl font-bold tracking-tighter text-white">Ducklene</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-brand transition-colors">Features</a>
          <a href="#ai" className="text-sm font-medium text-muted-foreground hover:text-brand transition-colors">AI Intelligence</a>
        </div>
        <Link href="/chat">
          <Button className="bg-brand hover:bg-brand/90 text-white rounded-full px-6 flex gap-2 glow-orange-hover transition-all">
            Launch App <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-20 pb-32 px-6 flex flex-col items-center text-center">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-brand mb-8 animate-float">
          <Cpu className="w-3.5 h-3.5" />
          <span>Next-Gen Web3 Intelligence</span>
        </div>

        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight text-white mb-8 max-w-5xl leading-[1.1]">
          Ask Anything About <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-orange-400">Web3</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed">
          Analyze wallets, explain contracts, detect scams, and research crypto with the power of advanced AI. Your personal guide to the decentralized world.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/chat">
            <Button size="lg" className="bg-brand hover:bg-brand/90 text-white text-lg h-14 px-10 rounded-2xl glow-orange">
              Start Chatting
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="text-lg h-14 px-10 rounded-2xl border-white/10 hover:bg-white/5 bg-transparent">
            View Research
          </Button>
        </div>

        {/* Hero Illustration Mockup */}
        <div className="mt-20 w-full max-w-5xl mx-auto rounded-3xl border border-white/10 bg-card/30 p-2 overflow-hidden shadow-2xl">
            <div className="bg-background rounded-2xl aspect-[16/9] flex items-center justify-center border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent"></div>
                <div className="z-10 flex flex-col items-center gap-4">
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-brand/20 animate-bounce"></div>
                        <div className="w-12 h-12 rounded-full bg-orange-400/20 animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-12 h-12 rounded-full bg-yellow-500/20 animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                    <p className="text-muted-foreground font-mono text-sm">Awaiting Blockchain Query...</p>
                </div>
            </div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Powerful Web3 Tools</h2>
          <p className="text-muted-foreground">Everything you need to navigate the blockchain safely and efficiently.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {[
            {
              icon: <Wallet className="w-6 h-6 text-brand" />,
              title: "Wallet Analysis",
              desc: "Deep dive into any wallet address. View balances, activity history, and behavioral patterns."
            },
            {
              icon: <Code2 className="w-6 h-6 text-brand" />,
              title: "Contract Explanation",
              desc: "Get plain-English explanations of complex smart contracts. Understand permissions and logic."
            },
            {
              icon: <ShieldCheck className="w-6 h-6 text-brand" />,
              title: "Scam Detection",
              desc: "Identify potential risks, honeypots, and rugpull exploits before they affect you."
            },
            {
              icon: <Search className="w-6 h-6 text-brand" />,
              title: "Crypto Research",
              desc: "Generate comprehensive reports on projects, ecosystems, and market trends instantly."
            }
          ].map((f, i) => (
            <div key={i} className="p-8 rounded-3xl border border-white/5 bg-card/50 hover:border-brand/30 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 px-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 bg-card/20">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center font-bold text-white">D</div>
            <span className="text-xl font-bold tracking-tight text-white">Ducklene</span>
        </div>
        <p className="text-sm text-muted-foreground">© 2026 Ducklene. All rights reserved.</p>
        <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors">Discord</a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors">GitHub</a>
        </div>
      </footer>
    </div>
  )
}
