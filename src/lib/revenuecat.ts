export interface LiveProductMetrics {
  revenue: string;
  revenueHistory: number[];
  live: boolean;
}

const DEFAULT_PROJECT_ID = "proja1ec6b87";
const RC_API_BASE = "https://api.revenuecat.com/v2";
const REVALIDATE_SECONDS = 3600; // Refresh hourly via Next.js ISR

function formatMonthlyRevenue(amount: number): string {
  const safe = Number.isFinite(amount) && amount > 0 ? amount : 0;
  if (safe === 0) return "$0/mo";
  if (safe < 100 && Math.abs(safe - Math.round(safe)) > 0.005) {
    return `$${safe.toFixed(2)}/mo`;
  }
  return `$${Math.round(safe).toLocaleString("en-US")}/mo`;
}

function isoDateUTC(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function getSixMonthDateRange(now = new Date()): {
  startDate: string;
  endDate: string;
} {
  // First day of the month 5 months ago -> today (gives 6 monthly buckets including current month)
  const start = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1)
  );
  return {
    startDate: isoDateUTC(start),
    endDate: isoDateUTC(now),
  };
}

interface OverviewResponse {
  metrics?: Array<{
    id?: string;
    value?: number;
  }>;
}

interface ChartValuePoint {
  cohort?: number;
  incomplete?: boolean;
  measure?: number;
  value?: number;
}

interface ChartResponse {
  measures?: Array<{
    display_name?: string;
  }>;
  values?: ChartValuePoint[];
}

export async function getFlowRevenueMetrics(fallback: {
  revenue: string;
  revenueHistory: readonly number[];
}): Promise<LiveProductMetrics> {
  const apiKey = process.env.REVENUECAT_API_KEY?.trim();
  const projectId =
    process.env.REVENUECAT_PROJECT_ID?.trim() || DEFAULT_PROJECT_ID;

  if (!apiKey) {
    return {
      revenue: fallback.revenue,
      revenueHistory: [...fallback.revenueHistory],
      live: false,
    };
  }

  const headers = {
    Authorization: `Bearer ${apiKey}`,
    Accept: "application/json",
  };

  const { startDate, endDate } = getSixMonthDateRange();

  const overviewUrl = `${RC_API_BASE}/projects/${encodeURIComponent(
    projectId
  )}/metrics/overview?currency=USD`;

  const chartParams = new URLSearchParams({
    resolution: "2", // monthly buckets (0=day, 1=week, 2=month)
    start_date: startDate,
    end_date: endDate,
    currency: "USD",
    realtime: "true",
  });
  const chartUrl = `${RC_API_BASE}/projects/${encodeURIComponent(
    projectId
  )}/charts/revenue?${chartParams.toString()}`;

  try {
    const [overviewRes, chartRes] = await Promise.all([
      fetch(overviewUrl, {
        headers,
        next: { revalidate: REVALIDATE_SECONDS },
      }),
      fetch(chartUrl, {
        headers,
        next: { revalidate: REVALIDATE_SECONDS },
      }),
    ]);

    let trailing28dRevenue: number | null = null;
    if (overviewRes.ok) {
      const overview = (await overviewRes.json()) as OverviewResponse;
      // Use "revenue" (Last 28 days) rather than "mrr" because Flow+ Lifetime is a one-time IAP
      const revMetric = overview.metrics?.find((m) => m.id === "revenue");
      if (typeof revMetric?.value === "number") {
        trailing28dRevenue = revMetric.value;
      }
    }

    let monthlyHistory: number[] | null = null;
    if (chartRes.ok) {
      const chart = (await chartRes.json()) as ChartResponse;
      const revMeasureIndex = Math.max(
        0,
        chart.measures?.findIndex(
          (m) => m.display_name?.toLowerCase() === "revenue"
        ) ?? 0
      );
      const revPoints = (chart.values ?? [])
        .filter((pt) => (pt.measure ?? 0) === revMeasureIndex)
        .sort((a, b) => (a.cohort ?? 0) - (b.cohort ?? 0))
        .map((pt) => (typeof pt.value === "number" ? pt.value : 0));

      if (revPoints.length >= 2) {
        monthlyHistory = revPoints.slice(-6);
      }
    }

    if (trailing28dRevenue === null && monthlyHistory === null) {
      return {
        revenue: fallback.revenue,
        revenueHistory: [...fallback.revenueHistory],
        live: false,
      };
    }

    const resolvedHistory = monthlyHistory ?? [...fallback.revenueHistory];
    const resolvedAmount =
      trailing28dRevenue ?? resolvedHistory[resolvedHistory.length - 1] ?? 0;

    return {
      revenue: formatMonthlyRevenue(resolvedAmount),
      revenueHistory: resolvedHistory,
      live: true,
    };
  } catch {
    return {
      revenue: fallback.revenue,
      revenueHistory: [...fallback.revenueHistory],
      live: false,
    };
  }
}
