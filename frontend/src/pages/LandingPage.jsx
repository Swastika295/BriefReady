import React from 'react';
import { Link } from 'react-router-dom';
import {
  SearchCheck,
  FileText,
  ShieldCheck,
  HelpCircle,
  Gauge,
  AlertTriangle,
  Layers,
  PenTool,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Logo from '../components/Logo';

export default function LandingPage() {
  const features = [
    {
      icon: SearchCheck,
      title: 'AI Requirement Analysis',
      description:
        'Parses unstructured client emails, messages, and notes into distinct functional and operational items.',
    },
    {
      icon: FileText,
      title: 'Evidence-Based Classification',
      description:
        'Every requirement is anchored directly to exact quotes from the client request for complete traceability.',
    },
    {
      icon: ShieldCheck,
      title: 'No-Guess Mode',
      description:
        'Never turns AI assumptions into scope commitments. Unspecified items are explicitly flagged as "To be confirmed".',
    },
    {
      icon: HelpCircle,
      title: 'Smart Question Generator',
      description:
        'Produces targeted, client-ready clarification questions tailored to resolve gaps before quoting or building.',
    },
    {
      icon: Gauge,
      title: 'Project Readiness Score',
      description:
        'Evaluates specification completeness from 0 to 100 so you know immediately if a project is ready to start.',
    },
    {
      icon: AlertTriangle,
      title: 'Conflict Detection',
      description:
        'Surfaces contradictory timelines, budget constraints, or feature expectations hidden inside client notes.',
    },
    {
      icon: Layers,
      title: 'Scope Creep Detection',
      description:
        'Highlights open-ended terms and implied deliverables that commonly expand project boundaries mid-build.',
    },
    {
      icon: PenTool,
      title: 'Editable Brief Generator',
      description:
        'Compiles a clean, structured 12-section project brief you can refine, copy, and share with stakeholders.',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Paste Client Request',
      description: 'Drop in raw emails, discovery call notes, or vague message threads.',
    },
    {
      step: '02',
      title: 'AI Analyses Requirements',
      description: 'BriefReady separates verified facts from ambiguity using No-Guess Mode.',
    },
    {
      step: '03',
      title: 'Identify Missing Details',
      description: 'Review readiness scores, conflicts, vague terms, and client questions.',
    },
    {
      step: '04',
      title: 'Generate Structured Brief',
      description: 'Export an editable, professional project brief ready for client sign-off.',
    },
  ];

  const benefits = [
    'Better communication with non-technical clients',
    'Reduced misunderstandings before contracts are signed',
    'Less manual effort formatting discovery notes',
    'Fewer mid-project revisions and rework cycles',
    'Better project planning and realistic timelines',
    'Improved collaboration across product and engineering teams',
  ];

  return (
    <div id="home" className="min-h-screen flex flex-col bg-ivory-50 text-charcoal-900">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-16 pb-20 sm:pt-24 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-ivory-300/70">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ivory-200 border border-ivory-300 text-xs font-medium text-taupe-700 mb-6">
              <ShieldCheck className="w-3.5 h-3.5 text-taupe-600" />
              <span>Built with No-Guess Mode â€” Zero Fabricated Scope</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-charcoal-900 leading-[1.12]">
              Turn Unclear Requests Into Clear Project Plans.
            </h1>

            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-charcoal-700 leading-relaxed">
              BriefReady helps freelancers and teams transform vague client requests into structured
              project briefs by identifying missing details, highlighting unclear requirements and
              generating smart clarification questions.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link to="/login">
                <Button size="lg">
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href="#features">
                <Button variant="outline" size="lg">
                  Explore Features
                </Button>
              </a>
            </div>
          </div>

          {/* Clean Product Preview */}
          <div className="mt-16 max-w-5xl mx-auto">
            <div className="rounded-2xl bg-ivory-100 border border-ivory-300 shadow-elevated overflow-hidden">
              <div className="px-5 py-3.5 bg-ivory-200/70 border-b border-ivory-300 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-taupe-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-taupe-400/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-taupe-400/30" />
                  <span className="ml-2 text-xs font-medium text-charcoal-700">
                    BriefReady Analysis â€” Client Portal Redesign
                  </span>
                </div>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-status-amberBg text-status-amberText border border-status-amberBorder">
                  Readiness: 62 / 100
                </span>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-status-greenText">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirmed Requirement</span>
                  </div>
                  <p className="text-sm font-medium text-charcoal-900">
                    Role-based client login & invoice download
                  </p>
                  <blockquote className="text-xs text-charcoal-700 border-l-2 border-status-greenBorder pl-3 italic">
                    â€œClients need to log in and download past PDF invoices.â€
                  </blockquote>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-status-amberText">
                    <Clock className="w-4 h-4" />
                    <span>Unclear / Vague Term</span>
                  </div>
                  <p className="text-sm font-medium text-charcoal-900">
                    â€œModern dashboard with fast reportingâ€
                  </p>
                  <p className="text-xs text-charcoal-700">
                    Metrics, export formats, and latency expectations are unspecified.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-status-redText">
                    <AlertCircle className="w-4 h-4" />
                    <span>Missing Information</span>
                  </div>
                  <p className="text-sm font-medium text-charcoal-900">
                    Payment gateway & target launch date
                  </p>
                  <p className="text-xs text-charcoal-700">
                    Marked as <span className="font-medium">To be confirmed</span> in project brief.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-taupe-600">
                Platform Capabilities
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-charcoal-900">
                Built for Clarity Before Code Begins
              </h2>
              <p className="mt-3 text-base text-charcoal-700">
                Eight focused capabilities designed to eliminate guesswork from client discovery.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-ivory-200 border border-ivory-300 flex items-center justify-center text-taupe-700">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="text-base font-semibold text-charcoal-900">{feat.title}</h3>
                    <p className="text-sm text-charcoal-700 leading-relaxed">{feat.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-ivory-100 border-y border-ivory-300/70"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-taupe-600">
                Workflow
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-charcoal-900">
                How BriefReady Works
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((item) => (
                <div key={item.step} className="border-t-2 border-taupe-400/50 pt-5 space-y-2">
                  <span className="text-xs font-semibold tracking-wider text-taupe-600">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-charcoal-900">{item.title}</h3>
                  <p className="text-sm text-charcoal-700 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & About Section */}
        <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-taupe-600">
                Why BriefReady
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-900">
                Stop Building on Unverified Assumptions
              </h2>
              <p className="text-base text-charcoal-700 leading-relaxed">
                Most project delays originate in the first conversation. BriefReady gives
                freelancers, agencies, and startups a disciplined framework to audit client
                expectations before writing a single line of code.
              </p>
              <div className="pt-2">
                <Link to="/login">
                  <Button>
                    Start Analysing Requests
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 p-4 rounded-xl bg-ivory-100 border border-ivory-300/80"
                >
                  <CheckCircle2 className="w-5 h-5 text-status-greenText shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-charcoal-900">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-ivory-100 border-t border-ivory-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <Logo size="sm" />
            <p className="text-xs text-charcoal-700 leading-relaxed">
              AI-Powered Project Brief Builder. Transforming ambiguous client requests into
              evidence-backed, structured project plans with No-Guess Mode.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-charcoal-700">
            <a href="#home" className="hover:text-charcoal-900">
              Home
            </a>
            <a href="#features" className="hover:text-charcoal-900">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-charcoal-900">
              How It Works
            </a>
            <Link to="/login" className="hover:text-charcoal-900">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
