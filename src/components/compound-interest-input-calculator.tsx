"use client";

import { useMemo, useState } from "react";
import { TrendingUpIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { GrowthChart } from "@/components/growth-chart";
import { CompoundSchedule } from "@/components/compound-schedule";
import { calculateCompoundGrowth } from "@/lib/finance";
import { formatCurrency, formatPercent } from "@/lib/format";

const DEFAULTS = {
  principal: "10000",
  monthly: "500",
  rate: "7",
  years: "20",
};

const LIMITS = {
  principal: { min: 0, max: 10_000_000 },
  monthly: { min: 0, max: 100_000 },
  rate: { min: 0, max: 30 },
  years: { min: 1, max: 50 },
};

const NUMBER_INPUT_CLASS =
  "h-10 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

function parseNumber(value: string): number {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function normalize(
  value: string,
  min: number,
  max: number,
  fallback: number,
): string {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed)) {
    return String(fallback);
  }
  return String(clamp(parsed, min, max));
}

export function CompoundInterestInputCalculator() {
  const [principal, setPrincipal] = useState(DEFAULTS.principal);
  const [monthly, setMonthly] = useState(DEFAULTS.monthly);
  const [rate, setRate] = useState(DEFAULTS.rate);
  const [years, setYears] = useState(DEFAULTS.years);

  const principalValue = Math.max(parseNumber(principal), 0);
  const monthlyValue = Math.max(parseNumber(monthly), 0);
  const parsedRate = parseNumber(rate);
  const parsedYears = parseNumber(years);

  const rateValue = clamp(parsedRate, LIMITS.rate.min, LIMITS.rate.max);
  const yearsValue = clamp(parsedYears, LIMITS.years.min, LIMITS.years.max);

  const rateOutOfRange =
    parsedRate < LIMITS.rate.min || parsedRate > LIMITS.rate.max;
  const yearsOutOfRange =
    parsedYears < LIMITS.years.min || parsedYears > LIMITS.years.max;

  const result = useMemo(
    () =>
      calculateCompoundGrowth({
        principal: principalValue,
        monthlyContribution: monthlyValue,
        annualRate: rateValue,
        years: yearsValue,
      }),
    [principalValue, monthlyValue, rateValue, yearsValue],
  );

  const growthPercent = Math.round(result.interestShare * 100);

  return (
    <>
      <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="shadow-sm shadow-brand/5">
          <CardHeader>
            <CardTitle>Investment parameters</CardTitle>
            <CardDescription>
              Enter your initial savings, regular contribution, return rate, and
              duration.
            </CardDescription>
            <CardAction>
              <Badge variant="secondary">
                <TrendingUpIcon data-icon="inline-start" />
                Investing
              </Badge>
            </CardAction>
          </CardHeader>

          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="compound-input-principal">
                  Initial investment
                </FieldLabel>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 flex w-7 items-center justify-center text-sm text-muted-foreground"
                  >
                    $
                  </span>
                  <Input
                    id="compound-input-principal"
                    type="number"
                    inputMode="decimal"
                    min={LIMITS.principal.min}
                    step={1000}
                    value={principal}
                    onChange={(event) => setPrincipal(event.target.value)}
                    onBlur={() =>
                      setPrincipal(
                        normalize(
                          principal,
                          LIMITS.principal.min,
                          LIMITS.principal.max,
                          Number(DEFAULTS.principal),
                        ),
                      )
                    }
                    className={`${NUMBER_INPUT_CLASS} pl-7 tabular-nums`}
                    aria-describedby="compound-input-principal-description"
                  />
                </div>
                <FieldDescription id="compound-input-principal-description">
                  The starting lump sum amount.
                </FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor="compound-input-monthly">
                  Monthly contribution
                </FieldLabel>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 flex w-7 items-center justify-center text-sm text-muted-foreground"
                  >
                    $
                  </span>
                  <Input
                    id="compound-input-monthly"
                    type="number"
                    inputMode="decimal"
                    min={LIMITS.monthly.min}
                    step={50}
                    value={monthly}
                    onChange={(event) => setMonthly(event.target.value)}
                    onBlur={() =>
                      setMonthly(
                        normalize(
                          monthly,
                          LIMITS.monthly.min,
                          LIMITS.monthly.max,
                          Number(DEFAULTS.monthly),
                        ),
                      )
                    }
                    className={`${NUMBER_INPUT_CLASS} pl-7 tabular-nums`}
                    aria-describedby="compound-input-monthly-description"
                  />
                </div>
                <FieldDescription id="compound-input-monthly-description">
                  Amount added to the investment every month.
                </FieldDescription>
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field data-invalid={rateOutOfRange || undefined}>
                  <FieldLabel htmlFor="compound-input-rate">
                    Annual interest rate
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id="compound-input-rate"
                      type="number"
                      inputMode="decimal"
                      min={LIMITS.rate.min}
                      max={LIMITS.rate.max}
                      step={0.1}
                      value={rate}
                      onChange={(event) => setRate(event.target.value)}
                      onBlur={() =>
                        setRate(
                          normalize(
                            rate,
                            LIMITS.rate.min,
                            LIMITS.rate.max,
                            Number(DEFAULTS.rate),
                          ),
                        )
                      }
                      className={`${NUMBER_INPUT_CLASS} pr-7 tabular-nums`}
                      aria-invalid={rateOutOfRange || undefined}
                      aria-describedby={
                        rateOutOfRange
                          ? "compound-input-rate-error"
                          : "compound-input-rate-description"
                      }
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-sm text-muted-foreground"
                    >
                      %
                    </span>
                  </div>
                  {rateOutOfRange ? (
                    <FieldError id="compound-input-rate-error">
                      Enter a rate between 0% and 30%.
                    </FieldError>
                  ) : (
                    <FieldDescription id="compound-input-rate-description">
                      Expected annual return.
                    </FieldDescription>
                  )}
                </Field>

                <Field data-invalid={yearsOutOfRange || undefined}>
                  <FieldLabel htmlFor="compound-input-years">
                    Investment duration
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id="compound-input-years"
                      type="number"
                      inputMode="numeric"
                      min={LIMITS.years.min}
                      max={LIMITS.years.max}
                      step={1}
                      value={years}
                      onChange={(event) => setYears(event.target.value)}
                      onBlur={() =>
                        setYears(
                          normalize(
                            years,
                            LIMITS.years.min,
                            LIMITS.years.max,
                            Number(DEFAULTS.years),
                          ),
                        )
                      }
                      className={`${NUMBER_INPUT_CLASS} pr-14 tabular-nums`}
                      aria-invalid={yearsOutOfRange || undefined}
                      aria-describedby={
                        yearsOutOfRange
                          ? "compound-input-years-error"
                          : "compound-input-years-description"
                      }
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-sm text-muted-foreground"
                    >
                      years
                    </span>
                  </div>
                  {yearsOutOfRange ? (
                    <FieldError id="compound-input-years-error">
                      Enter between 1 and 50 years.
                    </FieldError>
                  ) : (
                    <FieldDescription id="compound-input-years-description">
                      Total investment horizon.
                    </FieldDescription>
                  )}
                </Field>
              </div>
            </FieldGroup>
          </CardContent>
        </Card>

        <Card className="shadow-sm shadow-brand/5 ring-brand/15 lg:sticky lg:top-20">
          <CardHeader>
            <CardTitle>Projected growth</CardTitle>
            <CardDescription>
              Based on monthly compounding and consistent contributions.
            </CardDescription>
            <CardAction>
              <Badge variant="secondary" className="text-brand">
                <TrendingUpIcon data-icon="inline-start" />
                {formatPercent(growthPercent, 0)} growth
              </Badge>
            </CardAction>
          </CardHeader>

          <CardContent className="flex flex-col gap-6">
            <div className="flex flex-col gap-1" aria-live="polite">
              <span className="text-sm text-muted-foreground">
                Projected balance in {yearsValue}{" "}
                {yearsValue === 1 ? "year" : "years"}
              </span>
              <span className="text-3xl font-bold tracking-tight text-brand tabular-nums">
                {formatCurrency(result.balance)}
              </span>
            </div>

            <GrowthChart data={result.points} />

            <Separator />

            <dl className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-muted-foreground">
                  Total contributions
                </dt>
                <dd className="text-base font-medium tabular-nums">
                  {formatCurrency(result.contributions)}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-muted-foreground">
                  Interest earned
                </dt>
                <dd className="text-base font-medium tabular-nums text-brand">
                  {formatCurrency(result.interest)}
                </dd>
              </div>
            </dl>
          </CardContent>

          <CardFooter>
            <p className="text-xs text-muted-foreground">
              Projections assume a constant rate with monthly compounding. Fees
              and taxes not included.
            </p>
          </CardFooter>
        </Card>
      </div>

      <CompoundSchedule
        principal={principalValue}
        monthlyContribution={monthlyValue}
        annualRate={rateValue}
        years={yearsValue}
      />
    </>
  );
}
