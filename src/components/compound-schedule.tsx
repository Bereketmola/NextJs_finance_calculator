"use client";

import { useMemo, useState } from "react";
import { CalendarRangeIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { calculateCompoundSchedule } from "@/lib/finance";
import { formatCurrency, formatCurrencyPrecise } from "@/lib/format";

type CompoundScheduleProps = {
  principal: number;
  monthlyContribution: number;
  annualRate: number;
  years: number;
};

type FrequencyType = "monthly" | "quarterly" | "annually";

export function CompoundSchedule({
  principal,
  monthlyContribution,
  annualRate,
  years,
}: CompoundScheduleProps) {
  const [frequency, setFrequency] = useState<FrequencyType>("annually");
  const [showAll, setShowAll] = useState(false);

  const schedule = useMemo(
    () =>
      calculateCompoundSchedule({
        principal,
        monthlyContribution,
        annualRate,
        years,
        frequency,
      }),
    [principal, monthlyContribution, annualRate, years, frequency],
  );

  const INITIAL_ROWS_LIMIT = 15;
  const displayedRows =
    showAll || schedule.rows.length <= INITIAL_ROWS_LIMIT
      ? schedule.rows
      : schedule.rows.slice(0, INITIAL_ROWS_LIMIT);

  return (
    <Card id="investment-schedule" className="mt-8 shadow-sm shadow-brand/5">
      <CardHeader>
        <CardTitle>Detailed Investment Growth Schedule</CardTitle>
        <CardDescription>
          View how your investment grows over time, including contributions,
          compound interest, and accumulated balance.
        </CardDescription>
        <CardAction>
          <Badge variant="secondary">
            <CalendarRangeIcon data-icon="inline-start" />
            {schedule.periodsCount} periods ({frequency})
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        {/* Summary Metrics */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 rounded-xl bg-muted/50 p-4 ring-1 ring-border/60">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
              Total Invested
            </span>
            <span className="text-lg font-semibold tabular-nums text-foreground">
              {formatCurrency(schedule.totalInvested)}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
              Interest Earned
            </span>
            <span className="text-lg font-semibold tabular-nums text-brand">
              {formatCurrency(schedule.totalInterest)}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
              Final Balance
            </span>
            <span className="text-lg font-bold tabular-nums text-foreground">
              {formatCurrency(schedule.finalBalance)}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
              Periods
            </span>
            <span className="text-lg font-semibold tabular-nums text-foreground">
              {schedule.periodsCount}
            </span>
          </div>
        </div>

        {/* Frequency Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              id="compound-frequency-label"
              className="text-sm text-muted-foreground"
            >
              Frequency
            </span>
            <Select
              items={[
                { value: "annually", label: "Annually" },
                { value: "quarterly", label: "Quarterly" },
                { value: "monthly", label: "Monthly" },
              ]}
              value={frequency}
              onValueChange={(val) => {
                setFrequency(val as FrequencyType);
                setShowAll(false);
              }}
            >
              <SelectTrigger
                className="w-36 data-[size=default]:h-9"
                aria-labelledby="compound-frequency-label"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="annually">Annually</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <p className="text-sm text-muted-foreground tabular-nums">
            {years} {years === 1 ? "year" : "years"} at {annualRate}% annual
            return
          </p>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-lg ring-1 ring-border/80 [&_[data-slot=table-container]]:max-h-[32rem]">
          <Table className="min-w-[48rem]">
            <TableCaption className="sr-only">
              Detailed compound investment schedule showing opening balance,
              contributions, interest earned, totals, and closing balance.
            </TableCaption>
            <TableHeader className="[&_th]:sticky [&_th]:top-0 [&_th]:z-10 [&_th]:border-b [&_th]:border-border [&_th]:bg-brand-tint">
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-left">Period</TableHead>
                <TableHead className="text-right">Opening Balance</TableHead>
                <TableHead className="text-right">Contributions</TableHead>
                <TableHead className="text-right">Interest Earned</TableHead>
                <TableHead className="text-right">Total Invested</TableHead>
                <TableHead className="text-right">Total Interest</TableHead>
                <TableHead className="text-right">Closing Balance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayedRows.map((row) => (
                <TableRow key={row.period} className="hover:bg-brand-tint/40">
                  <TableCell className="text-left font-medium text-muted-foreground">
                    {row.label}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCurrencyPrecise(row.openingBalance)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatCurrencyPrecise(row.contributions)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-brand font-medium">
                    {formatCurrencyPrecise(row.interest)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatCurrencyPrecise(row.totalContributions)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatCurrencyPrecise(row.totalInterest)}
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">
                    {formatCurrencyPrecise(row.closingBalance)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow className="hover:bg-transparent">
                <TableCell className="text-left font-semibold">
                  Final Totals
                </TableCell>
                <TableCell className="text-right tabular-nums">-</TableCell>
                <TableCell className="text-right tabular-nums">-</TableCell>
                <TableCell className="text-right tabular-nums">-</TableCell>
                <TableCell className="text-right tabular-nums font-semibold">
                  {formatCurrencyPrecise(schedule.totalInvested)}
                </TableCell>
                <TableCell className="text-right tabular-nums font-semibold text-brand">
                  {formatCurrencyPrecise(schedule.totalInterest)}
                </TableCell>
                <TableCell className="text-right tabular-nums font-bold">
                  {formatCurrencyPrecise(schedule.finalBalance)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>

        {schedule.rows.length > INITIAL_ROWS_LIMIT && !showAll && (
          <div className="flex justify-center pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAll(true)}
            >
              Show all {schedule.rows.length} periods
            </Button>
          </div>
        )}
      </CardContent>

      <CardFooter>
        <p className="text-xs text-muted-foreground">
          Projections assume a constant return rate with monthly compounding.
          Taxes, fees, and inflation are excluded.
        </p>
      </CardFooter>
    </Card>
  );
}
