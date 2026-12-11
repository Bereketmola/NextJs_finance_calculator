import type { Metadata } from "next";
import {
  CheckIcon,
  PercentIcon,
  ReceiptTextIcon,
  SparklesIcon,
  TrendingUpIcon,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CompoundInterestInputCalculator } from "@/components/compound-interest-input-calculator";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Compound Interest Calculator",
  description:
    "Project how your savings and investments grow over time with compound interest and regular monthly contributions. Explore year-by-year growth charts and contribution breakdowns.",
};

const steps = [
  {
    title: "Initial principal & contributions",
    description:
      "Start with your current savings and add regular monthly contributions to supercharge your investment timeline.",
    icon: TrendingUpIcon,
  },
  {
    title: "Rate and timeframe",
    description:
      "Set your expected annual return rate and choose how many years you want your money to compound.",
    icon: PercentIcon,
  },
  {
    title: "Watch the growth",
    description:
      "See how interest builds upon interest over time, separating total contributions from pure investment earnings.",
    icon: ReceiptTextIcon,
  },
];

const faqs = [
  {
    question: "What is compound interest?",
    answer:
      "Compound interest is the addition of interest to the principal sum of a loan or deposit, or in other words, interest on interest. It makes a sum grow at a faster rate than simple interest, which is calculated only on the principal amount.",
  },
  {
    question: "How are the projections calculated?",
    answer:
      "The calculator uses monthly compounding, where your balance at the end of each month earns interest based on the monthly rate (annual rate divided by 12), plus any additional monthly contribution you specified.",
  },
  {
    question: "Why do regular monthly contributions matter so much?",
    answer:
      "Regular contributions feed the compounding engine consistently. Over long time horizons, the combination of your initial lump sum, regular monthly deposits, and exponential interest yields substantial long-term growth.",
  },
  {
    question: "Are investment returns guaranteed?",
    answer:
      "No. Real-world returns fluctuate based on market performance, inflation, fees, and taxes. This calculator provides a mathematical projection based on a constant annual return rate.",
  },
  {
    question: "Does this include taxes or fees?",
    answer:
      "No. Platform fees, management fees, capital gains taxes, and income taxes are not included in these projections. Actual returns will vary depending on your account type and tax jurisdiction.",
  },
  {
    question: "How long should I invest for?",
    answer:
      "Compound interest rewards patience and time in the market. The longer your time horizon, the more pronounced the snowball effect of interest on interest becomes.",
  },
];

function Hero() {
  return (
    <section
      aria-labelledby="compound-hero-heading"
      className="relative overflow-hidden border-b border-border/60"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 60% 55% at 50% 0%, black 10%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 55% at 50% 0%, black 10%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 size-[34rem] -translate-x-1/2 rounded-full bg-brand-sky/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 -z-10 size-[28rem] rounded-full bg-brand/10 blur-3xl"
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex max-w-3xl flex-col items-start gap-5">
          <Badge variant="secondary" className="text-brand">
            <SparklesIcon data-icon="inline-start" />
            Compound growth
          </Badge>

          <h1
            id="compound-hero-heading"
            className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Compound interest calculator
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            See how regular contributions and compound growth add up over time.
            Visualize your investment trajectory with year-by-year charts and
            detailed breakdowns.
          </p>

          <ul className="flex flex-wrap gap-2">
            {["No sign-up needed", "Free to use", "Updates instantly"].map(
              (item) => (
                <li key={item}>
                  <Badge
                    variant="outline"
                    className="border-brand/20 bg-brand-tint/50 text-brand"
                  >
                    <CheckIcon data-icon="inline-start" />
                    {item}
                  </Badge>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CalculatorSection() {
  return (
    <section
      id="calculator"
      aria-labelledby="compound-calculator-heading"
      className="bg-muted/40 py-20 sm:py-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <h2
            id="compound-calculator-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Project your savings growth
          </h2>
          <p className="text-lg text-muted-foreground">
            Adjust the sliders to explore different scenarios — results update
            instantly.
          </p>
        </div>

        <CompoundInterestInputCalculator />
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-heading" className="py-20 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-4">
          <Badge
            variant="outline"
            className="border-brand/20 bg-brand-tint/60 text-brand"
          >
            How it works
          </Badge>
          <h2
            id="how-it-works-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            The power of compounding over time.
          </h2>
          <p className="text-lg text-muted-foreground">
            Building wealth relies on consistency, expected returns, and giving
            your money time to grow.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Card
                key={step.title}
                className="transition-shadow duration-300 hover:shadow-lg hover:shadow-brand/5"
              >
                <CardHeader>
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-tint text-brand ring-1 ring-brand/15">
                    <Icon className="size-5" />
                  </span>
                  <CardTitle className="mt-2">{step.title}</CardTitle>
                  <CardDescription>{step.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        <div className="rounded-2xl bg-brand-tint/50 p-8 ring-1 ring-brand/10 sm:p-10">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">The formula: </span>
            monthly compound growth projects future value using
            <span className="font-mono text-brand">
              {" "}
              A = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) - 1) / (r/n)]
            </span>
            , factoring in initial capital, monthly deposits, and monthly
            compounding frequency.
          </p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section
      aria-labelledby="compound-faq-heading"
      className="bg-muted/40 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-4">
          <Badge
            variant="outline"
            className="border-brand/20 bg-brand-tint/60 text-brand"
          >
            FAQ
          </Badge>
          <h2
            id="compound-faq-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Compound interest questions, answered.
          </h2>
          <p className="text-lg text-muted-foreground">
            Key insights to keep in mind when planning your long-term savings.
          </p>
        </div>

        <Accordion defaultValue={["compound-faq-0"]}>
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`compound-faq-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default function CompoundInterestCalculatorPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content" className="flex-1">
        <Hero />
        <CalculatorSection />
        <HowItWorks />
        <Faq />
      </main>

      <SiteFooter />
    </div>
  );
}
