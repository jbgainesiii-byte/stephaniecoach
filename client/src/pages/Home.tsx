import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { 
  Heart, 
  TrendingUp, 
  Shield, 
  Sparkles, 
  Users, 
  BookOpen,
  Calendar,
  Mail,
  FileText,
  CheckCircle2,
  Award,
  Target,
  Rocket,
  Building2,
  Globe
} from "lucide-react";

export default function Home() {
  const [cohorts, setCohorts] = useState(4);
  const [clientsPerCohort, setClientsPerCohort] = useState(8);
  
  // Using mid-range pricing for calculations
  const claritySessionRevenue = 650 * 10; // Mid-range of $500-$800
  const groupAcceleratorRevenue = 2500 * cohorts * clientsPerCohort; // Mid-range of $2,000-$3,000
  const totalRevenue = claritySessionRevenue + groupAcceleratorRevenue;

  return (
    <div className="min-h-screen bg-[#F5F5DC]">
      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#B87333]/10 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-[#B87333]" />
            <span className="text-sm font-semibold text-[#B87333]">A Personal Blueprint</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#2D2D2D] mb-6 leading-tight">
            The Legacy Launchpad
          </h1>
          <p className="text-xl md:text-2xl text-[#2D2D2D]/80 mb-8 leading-relaxed">
            A Blueprint for Stephanie's Next Chapter
          </p>
          <p className="text-lg text-[#2D2D2D]/70 max-w-2xl mx-auto mb-12">
            Transforming four decades of leadership wisdom into a movement that inspires, coaches, and develops the next generation of leaders—bringing out the best in them when they can't see it themselves.
          </p>
          <Button 
            size="lg" 
            className="bg-[#B87333] hover:bg-[#A66829] text-white px-8 py-6 text-lg rounded-md"
            onClick={() => window.open('https://detroitaiworks.com', '_blank')}
          >
            Begin Your Journey
          </Button>
        </div>
      </section>

      {/* The Heart of the Mission Section */}
      <section className="py-20 bg-white">
        <div className="container max-w-5xl">
          <div className="flex items-center gap-3 mb-8">
            <Heart className="w-10 h-10 text-[#B87333]" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D]">
              The Heart of the Mission
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-[#2D2D2D]/80 leading-relaxed space-y-6">
            <p>
              Stephanie, your journey has always been guided by a profound love for people—a love that has shaped every conversation, every mentorship, and every moment you've invested in developing leaders over the past forty years. You've seen it time and again: the talented professional promoted into leadership, suddenly navigating invisible tests and unspoken rules. The Black woman walking into rooms where she's the "only one," carrying not just her own aspirations but the weight of representation. The accidental manager, brilliant in their craft, now facing the loneliness and anxiety of leading others.
            </p>
            <p>
              You know their struggle because you've lived it. You've walked through those doors, sat in those rooms, and found your way through the maze. And along the way, you discovered something powerful: your gift isn't just in navigating the path—it's in inspiring, coaching, and developing others to find their own way forward.
            </p>
            <div className="bg-gradient-to-r from-[#B87333]/10 to-transparent border-l-4 border-[#B87333] p-6 rounded-r-lg">
              <p className="text-xl font-semibold text-[#2D2D2D] m-0">
                This isn't about building a business. This is about starting a movement—a renaissance of leadership that brings out the brilliance in people when they can't see it themselves.
              </p>
            </div>
            <p>
              Your entire career has been preparation for this moment. Every difficult conversation you've navigated, every leader you've mentored, every breakthrough you've witnessed—it's all been training you to gather this wisdom and share it with the people who need it most. This blueprint is your guide to turn that calling into a thriving practice that serves leaders at the most critical moments of their careers.
            </p>
          </div>
        </div>
      </section>

      {/* Market Opportunity Section */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="container max-w-5xl">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-10 h-10 text-[#B87333]" />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D]">
              The Market Opportunity
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 bg-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <Globe className="w-12 h-12 text-[#B87333] mb-4" />
              <div className="text-5xl font-bold text-[#B87333] mb-4">$161.10B</div>
              <div className="text-xl font-semibold text-[#2D2D2D] mb-2">Global Market by 2030</div>
              <p className="text-[#2D2D2D]/70">
                The Executive Coaching market is projected to reach $161.10 billion by 2030, with online learning and SME services as the fastest-growing segments.
              </p>
            </Card>
            <Card className="p-8 bg-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <Building2 className="w-12 h-12 text-[#B87333] mb-4" />
              <div className="text-5xl font-bold text-[#B87333] mb-4">$14.4B</div>
              <div className="text-xl font-semibold text-[#2D2D2D] mb-2">Metro Detroit Startup Ecosystem</div>
              <p className="text-[#2D2D2D]/70">
                Detroit's thriving startup ecosystem and dominant industries create constant demand for leadership development services.
              </p>
            </Card>
          </div>
          <div className="prose prose-lg max-w-none text-[#2D2D2D]/80 leading-relaxed">
            <p>
              Here in Metro Detroit, the landscape is exceptionally fertile. The region's dominant industries—Automotive, Health Care, and a startup ecosystem valued at $14.4 billion—are constantly producing the exact leaders you are meant to serve.
            </p>
            <div className="bg-gradient-to-r from-[#B87333]/10 to-transparent border-l-4 border-[#B87333] p-6 rounded-r-lg">
              <p className="text-lg font-semibold text-[#2D2D2D] m-0">
                No local provider focuses specifically on both high-potential Black women and the "accidental managers" in our tech scene, creating a unique and meaningful opportunity for you from day one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Must-Have Value Section */}
      <section className="py-20 bg-white">
        <div className="container max-w-6xl">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Target className="w-10 h-10 text-[#B87333]" />
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D]">
                Why They Will Choose You
              </h2>
            </div>
            <p className="text-xl text-[#2D2D2D]/70 max-w-3xl mx-auto">
              Your offer is not a "nice-to-have" extra; it is essential support for a real, high-stakes challenge.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <BookOpen className="w-12 h-12 text-[#B87333] mb-4" />
              <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                Beyond Free Information
              </h3>
              <p className="text-[#2D2D2D]/80 leading-relaxed">
                Information is not transformation. Generic advice from books or AI lacks the nuanced, culturally-aware context of someone who has successfully navigated four decades of the corporate journey. Your clients pay for judgment, lived wisdom, and a confidential space to practice high-stakes decisions.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <Award className="w-12 h-12 text-[#B87333] mb-4" />
              <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                Proven Value
              </h3>
              <p className="text-[#2D2D2D]/80 leading-relaxed">
                This is not an expense; it's an investment in their future. The cost of struggling in a new leadership role—demotion, burnout, or a stalled career—is devastating. Executive coaching provides 5.7 to 7.88 times return on investment. You are offering a clear path to career growth and advancement.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <Shield className="w-12 h-12 text-[#B87333] mb-4" />
              <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                100% Confidentiality
              </h3>
              <p className="text-[#2D2D2D]/80 leading-relaxed">
                Internal programs serve the company. Your work serves the individual. You offer two things no internal program can guarantee: 100% Confidentiality and 100% Commitment to Their Success. A safe space without corporate politics—a service of immense value.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Phase 1: Building Your Brand */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="container max-w-5xl">
          <div className="mb-12">
            <div className="text-[#B87333] font-semibold text-lg mb-2 flex items-center gap-2">
              <div className="w-8 h-8 bg-[#B87333] text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
              PHASE 1
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
              Building Your Brand
            </h2>
            <p className="text-xl text-[#2D2D2D]/70">
              Building a brand that is an authentic reflection of you.
            </p>
          </div>

          <div className="space-y-8">
            <Card className="p-8 bg-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-4">
                <Sparkles className="w-8 h-8 text-[#B87333] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                    Discovering Your Name
                  </h3>
                  <p className="text-[#2D2D2D]/80 leading-relaxed mb-4">
                    A powerful brand name captures your essence and attracts your community. We will not choose one for you; we will discover yours together through a guided workshop:
                  </p>
                  <ul className="space-y-3 text-[#2D2D2D]/80">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-[#B87333] mr-3 flex-shrink-0 mt-0.5" />
                      <span><strong>Harvest Keywords:</strong> Brainstorm words that resonate with your mission (Clarity, Ascent, Guide, Core, Legacy)</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-[#B87333] mr-3 flex-shrink-0 mt-0.5" />
                      <span><strong>Create Your Vision:</strong> Use AI tools to combine these words into unique, powerful naming concepts</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-[#B87333] mr-3 flex-shrink-0 mt-0.5" />
                      <span><strong>The Resonance Test:</strong> Choose the name that gives you a spark of energy—the true banner for your work</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-4">
                <FileText className="w-8 h-8 text-[#B87333] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                    Crafting Your Signature Method
                  </h3>
                  <p className="text-[#2D2D2D]/80 leading-relaxed">
                    Your genius is intuitive. We will make it clear and teachable. Through guided sessions, we will explore your expertise in communication and conflict resolution and shape it into your own Signature Method—the unique framework that becomes the heart of every service you offer.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Phase 2: Your Services */}
      <section className="py-20 bg-white">
        <div className="container max-w-6xl">
          <div className="mb-12">
            <div className="text-[#B87333] font-semibold text-lg mb-2 flex items-center gap-2">
              <div className="w-8 h-8 bg-[#B87333] text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
              PHASE 2
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
              Designing Your Services
            </h2>
            <p className="text-xl text-[#2D2D2D]/70">
              A framework for your genius that allows people to engage with you at different levels.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-sm font-semibold text-[#B87333] mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                THE INVITATION
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                Your Free Ebook
              </h3>
              <p className="text-[#2D2D2D]/80 leading-relaxed">
                A meaningful ebook that serves as your "digital handshake," sharing your wisdom and connecting with future clients.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-sm font-semibold text-[#B87333] mb-2 flex items-center gap-2">
                <Users className="w-4 h-4" />
                THE ENTRY OFFER
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                The "Clarity Session"
              </h3>
              <div className="text-2xl font-bold text-[#B87333] mb-3">$500 - $800</div>
              <p className="text-[#2D2D2D]/80 leading-relaxed">
                A 90-minute, one-on-one deep-dive where you apply your Signature Method to a client's single most pressing leadership challenge.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-sm font-semibold text-[#B87333] mb-2 flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                GROUP EXPERIENCE
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-4">
                The "Leadership Accelerator"
              </h3>
              <div className="text-2xl font-bold text-[#B87333] mb-3">$2,000 - $3,000 per person</div>
              <p className="text-[#2D2D2D]/80 leading-relaxed">
                A 6-week group coaching program where you guide a small, intimate group of 8-10 leaders through your complete Signature Method. Offered quarterly throughout the year.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-[#2D2D2D] to-[#3D3D3D] text-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-sm font-semibold text-[#B87333] mb-2 flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                THE CORE OFFER
              </div>
              <h3 className="font-serif text-3xl font-bold mb-4">
                Corporate Partnership
              </h3>
              <div className="text-3xl font-bold text-[#B87333] mb-3">Custom Pricing</div>
              <p className="text-white/90 leading-relaxed text-lg mb-4">
                The foundation of your practice. Partner with forward-thinking companies to develop their rising leaders. You bring your complete Leadership Accelerator framework directly to their teams, creating lasting impact at scale.
              </p>
              <div className="bg-white/10 rounded-lg p-6 mt-6">
                <div className="text-sm font-semibold text-[#B87333] mb-3">PARTNERSHIP STRUCTURE</div>
                <ul className="space-y-2 text-white/80">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Customized 6-week leadership development program</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Cohorts of 8-12 rising leaders per quarter</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Your complete Signature Method framework</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Ongoing support and measurement of impact</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Build lasting relationships with Detroit's top employers</span>
                  </li>
                </ul>
              </div>
            </Card>
          </div>

          {/* Advanced Pathways */}
          <div className="mt-16">
            <h3 className="font-serif text-3xl font-bold text-[#2D2D2D] mb-8 flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-[#B87333]" />
              Advanced Pathways: Scaling Your Impact
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <Users className="w-10 h-10 text-[#B87333] mb-4" />
                <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">Executive Coaching Retainers</h4>
                <p className="text-[#2D2D2D]/70">
                  Ongoing one-on-one coaching relationships with senior leaders navigating complex organizational challenges and career transitions.
                </p>
              </Card>
              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <Globe className="w-10 h-10 text-[#B87333] mb-4" />
                <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">The Leadership Community (Your Legacy)</h4>
                <p className="text-[#2D2D2D]/70">
                  An exclusive, members-only online community for program graduates, creating a powerful peer network and recurring revenue stream.
                </p>
              </Card>
              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <BookOpen className="w-10 h-10 text-[#B87333] mb-4" />
                <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">The Definitive Book</h4>
                <p className="text-[#2D2D2D]/70">
                  The ultimate expression of your authority: co-author the definitive book on your Signature Method, cementing your legacy as a thought leader.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Phase 3: Revenue Model with Interactive Slider */}
      <section className="py-20 bg-[#2D2D2D] text-white">
        <div className="container max-w-5xl">
          <div className="mb-12 text-center">
            <div className="text-[#B87333] font-semibold text-lg mb-2 flex items-center justify-center gap-2">
              <div className="w-8 h-8 bg-[#B87333] text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
              PHASE 3
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              The Revenue Model
            </h2>
            <p className="text-xl text-white/70">
              Premium pricing attracts serious clients who value your wisdom and creates sustainable impact.
            </p>
          </div>

          {/* Interactive Revenue Calculator */}
          <Card className="p-8 md:p-12 bg-white text-[#2D2D2D] border-none shadow-2xl mb-12">
            <div className="flex items-center justify-center gap-3 mb-8">
              <TrendingUp className="w-10 h-10 text-[#B87333]" />
              <h3 className="font-serif text-3xl font-bold text-center">
                Your Revenue Potential
              </h3>
            </div>
            
            <div className="space-y-8">
              {/* Cohorts Slider */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="font-semibold text-lg flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#B87333]" />
                    Quarterly Cohorts per Year
                  </label>
                  <span className="text-3xl font-bold text-[#B87333]">{cohorts}</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  value={cohorts}
                  onChange={(e) => setCohorts(Number(e.target.value))}
                  className="w-full h-3 bg-[#F5F5DC] rounded-lg appearance-none cursor-pointer accent-[#B87333]"
                  style={{
                    background: `linear-gradient(to right, #B87333 0%, #B87333 ${((cohorts - 2) / 4) * 100}%, #F5F5DC ${((cohorts - 2) / 4) * 100}%, #F5F5DC 100%)`
                  }}
                />
                <div className="flex justify-between text-sm text-[#2D2D2D]/60 mt-1">
                  <span>2 cohorts</span>
                  <span>6 cohorts</span>
                </div>
                <p className="text-sm text-[#2D2D2D]/60 mt-2">Recommended: 4 quarterly cohorts (one per quarter)</p>
              </div>

              {/* Clients per Cohort Slider */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="font-semibold text-lg flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#B87333]" />
                    Clients per Cohort
                  </label>
                  <span className="text-3xl font-bold text-[#B87333]">{clientsPerCohort}</span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="12"
                  value={clientsPerCohort}
                  onChange={(e) => setClientsPerCohort(Number(e.target.value))}
                  className="w-full h-3 bg-[#F5F5DC] rounded-lg appearance-none cursor-pointer accent-[#B87333]"
                  style={{
                    background: `linear-gradient(to right, #B87333 0%, #B87333 ${((clientsPerCohort - 6) / 6) * 100}%, #F5F5DC ${((clientsPerCohort - 6) / 6) * 100}%, #F5F5DC 100%)`
                  }}
                />
                <div className="flex justify-between text-sm text-[#2D2D2D]/60 mt-1">
                  <span>6 clients</span>
                  <span>12 clients</span>
                </div>
              </div>

              {/* Revenue Breakdown */}
              <div className="border-t-2 border-[#F5F5DC] pt-8 mt-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Clarity Sessions (10 clients)</span>
                    <span className="text-xl font-semibold">${claritySessionRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Leadership Accelerator ({cohorts} cohorts × {clientsPerCohort} clients)</span>
                    <span className="text-xl font-semibold">${groupAcceleratorRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t-2 border-[#B87333]">
                    <span className="text-2xl font-bold">Total Year 1 Revenue</span>
                    <span className="text-4xl font-bold text-[#B87333]">${totalRevenue.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="text-center space-y-4">
            <p className="text-white/70 text-lg">
              This is a realistic path to a fulfilling and profitable practice, serving leaders who truly value your wisdom.
            </p>
            <div className="bg-white/10 rounded-lg p-6 max-w-2xl mx-auto">
              <p className="text-white/80 text-base flex items-start gap-3">
                <Award className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                <span>Corporate partnerships can significantly increase revenue beyond these projections, with companies often investing $25,000-$50,000+ per cohort.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Phase 4: Launch Strategy */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="container max-w-5xl">
          <div className="mb-12">
            <div className="text-[#B87333] font-semibold text-lg mb-2 flex items-center gap-2">
              <div className="w-8 h-8 bg-[#B87333] text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
              PHASE 4
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
              The "Founding Circle" Launch Strategy
            </h2>
            <p className="text-xl text-[#2D2D2D]/70">
              Your authentic, low-risk plan to launch. We will not "sell." We will share and invite.
            </p>
          </div>

          <div className="space-y-6">
            <Card className="p-8 bg-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#B87333] to-[#A66829] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-3 flex items-center gap-2">
                    <Users className="w-6 h-6 text-[#B87333]" />
                    The "Vision Tour" (Weeks 1-4)
                  </h3>
                  <p className="text-[#2D2D2D]/80 leading-relaxed">
                    The most critical first step. Draw upon your incredible network. Identify 10-15 trusted former colleagues and mentees. Schedule "vision sharing" calls to ask for their honest feedback on your new mission. This is your market research, and it will naturally generate your first warm leads and referrals—an approach that honors Detroit's relationship-driven culture.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#B87333] to-[#A66829] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-3 flex items-center gap-2">
                    <Mail className="w-6 h-6 text-[#B87333]" />
                    The LinkedIn Hub (Weeks 1-8)
                  </h3>
                  <p className="text-[#2D2D2D]/80 leading-relaxed">
                    Based on the real challenges you hear in your conversations, establish yourself on LinkedIn as a trusted voice. Share two thoughtful "Leadership Letters" per week, offering your wisdom and building your reputation as a guide for emerging leaders.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#B87333] to-[#A66829] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl font-bold text-[#2D2D2D] mb-3 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-[#B87333]" />
                    The Invitation (Weeks 7-8)
                  </h3>
                  <p className="text-[#2D2D2D]/80 leading-relaxed">
                    Personally invite the most promising individuals from your Vision Tour and LinkedIn audience to apply for your exclusive "Founding Circle"—the pilot version of your group program. This creates it as a special opportunity from day one.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Phase 5: Launch Plan & Toolkit - NEW SECTION */}
      <section className="py-20 bg-white">
        <div className="container max-w-6xl">
          <div className="mb-12">
            <div className="text-[#B87333] font-semibold text-lg mb-2 flex items-center gap-2">
              <div className="w-8 h-8 bg-[#B87333] text-white rounded-full flex items-center justify-center text-sm font-bold">5</div>
              PHASE 5
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
              Your Launch Plan & Toolkit
            </h2>
            <p className="text-xl text-[#2D2D2D]/70">
              A simple, step-by-step plan to bring your vision to life.
            </p>
          </div>

          {/* First 30 Days Checklist */}
          <div className="mb-16">
            <h3 className="font-serif text-3xl font-bold text-[#2D2D2D] mb-8 flex items-center gap-3">
              <Calendar className="w-8 h-8 text-[#B87333]" />
              The "First 30 Days" Action Checklist
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-l-4 border-[#B87333] shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#B87333] text-white rounded-lg flex items-center justify-center font-bold">
                    W1
                  </div>
                  <h4 className="font-bold text-xl text-[#2D2D2D]">Week 1: The Foundation</h4>
                </div>
                <ul className="space-y-2 text-[#2D2D2D]/80">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Finalize Your Brand Name</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Create 'Vision Tour' List</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Schedule First 3 Vision Tour Calls</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-l-4 border-[#B87333] shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#B87333] text-white rounded-lg flex items-center justify-center font-bold">
                    W2
                  </div>
                  <h4 className="font-bold text-xl text-[#2D2D2D]">Week 2: The Vision Tour</h4>
                </div>
                <ul className="space-y-2 text-[#2D2D2D]/80">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Conduct First 3 Calls</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Publish First 'Leadership Letter' on LinkedIn</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Schedule Next 5 Calls</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-l-4 border-[#B87333] shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#B87333] text-white rounded-lg flex items-center justify-center font-bold">
                    W3
                  </div>
                  <h4 className="font-bold text-xl text-[#2D2D2D]">Week 3: Create & Refine</h4>
                </div>
                <ul className="space-y-2 text-[#2D2D2D]/80">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Shape Your 'Signature Method' with Detroit AI Works</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Publish Second Leadership Letter</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-l-4 border-[#B87333] shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#B87333] text-white rounded-lg flex items-center justify-center font-bold">
                    W4
                  </div>
                  <h4 className="font-bold text-xl text-[#2D2D2D]">Week 4: The Invitation</h4>
                </div>
                <ul className="space-y-2 text-[#2D2D2D]/80">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Finalize Program Offer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" />
                    <span>Send First Invitations to Your 'Founding Circle'</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>

          {/* Launch Kit */}
          <div>
            <h3 className="font-serif text-3xl font-bold text-[#2D2D2D] mb-8 flex items-center gap-3">
              <Rocket className="w-8 h-8 text-[#B87333]" />
              Your "Launch Kit" from Detroit AI Works
            </h3>
            <p className="text-lg text-[#2D2D2D]/70 mb-8">
              A portfolio of assets provided to ensure your success from day one.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <Mail className="w-10 h-10 text-[#B87333] mb-4" />
                <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">The "Vision Tour" Email Scripts</h4>
                <p className="text-[#2D2D2D]/70">
                  Masterfully crafted, word-for-word email scripts to reach out to your network with confidence and authenticity.
                </p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <FileText className="w-10 h-10 text-[#B87333] mb-4" />
                <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">The "LinkedIn Content System"</h4>
                <p className="text-[#2D2D2D]/70">
                  The first four 'Leadership Letter' topics and outlines, ready for your personal stories and insights.
                </p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <BookOpen className="w-10 h-10 text-[#B87333] mb-4" />
                <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">The "Signature Method" Workbook</h4>
                <p className="text-[#2D2D2D]/70">
                  The first draft of the workbook you will use with your clients, bringing your framework to life.
                </p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-[#F5F5DC] to-white border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <Award className="w-10 h-10 text-[#B87333] mb-4" />
                <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">The "Founding Circle" Application Form</h4>
                <p className="text-[#2D2D2D]/70">
                  A professionally designed application form to make your program feel exclusive and high-value.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Phase 6: Partnership */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="container max-w-5xl">
          <div className="mb-12">
            <div className="text-[#B87333] font-semibold text-lg mb-2 flex items-center gap-2">
              <div className="w-8 h-8 bg-[#B87333] text-white rounded-full flex items-center justify-center text-sm font-bold">6</div>
              PHASE 6
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
              Your Partner in the Mission
            </h2>
            <p className="text-xl text-[#2D2D2D]/70 mb-8">
              Detroit AI Works: Creating the digital foundation that transforms your wisdom into a thriving movement.
            </p>
          </div>

          <Card className="p-8 md:p-12 bg-white border-none shadow-lg mb-8">
            <p className="text-lg text-[#2D2D2D]/80 leading-relaxed mb-8">
              A powerful vision requires a powerful foundation. As your partner, Detroit AI Works will create the digital systems that transform your wisdom into a thriving practice. Our job is to handle all the complexity so you can stay in your zone of genius—inspiring and developing leaders.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <Sparkles className="w-6 h-6 text-[#B87333] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">Brand & Method Development</h4>
                  <p className="text-[#2D2D2D]/70">
                    Using our AI tools to help you discover your perfect brand name and shape your Signature Method.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Globe className="w-6 h-6 text-[#B87333] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">The Digital Hub</h4>
                  <p className="text-[#2D2D2D]/70">
                    Building your professional, beautiful website—the home for your brand and programs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FileText className="w-6 h-6 text-[#B87333] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">The AI-Powered Content System</h4>
                  <p className="text-[#2D2D2D]/70">
                    Building the tools that help you consistently share your wisdom on LinkedIn and attract your community.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Target className="w-6 h-6 text-[#B87333] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg text-[#2D2D2D] mb-2">Business Systems</h4>
                  <p className="text-[#2D2D2D]/70">
                    All the systems, automation, and tools you need to run a professional coaching practice seamlessly.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 bg-gradient-to-br from-[#2D2D2D] to-[#1D1D1D] text-white">
        <div className="container max-w-4xl text-center">
          <Rocket className="w-16 h-16 text-[#B87333] mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Transform your four decades of leadership wisdom into a thriving practice that serves the leaders who need you most. Let's start this movement together.
          </p>
          <Button 
            size="lg" 
            className="bg-[#B87333] hover:bg-[#A66829] text-white px-10 py-6 text-lg rounded-md shadow-xl hover:shadow-2xl transition-all duration-300"
            onClick={() => window.open('https://detroitaiworks.com', '_blank')}
          >
            Schedule Your Strategy Session
          </Button>
          <p className="text-white/60 mt-8 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Detroit AI Works • Creating Digital Foundations for Visionary Leaders
          </p>
        </div>
      </section>
    </div>
  );
}

