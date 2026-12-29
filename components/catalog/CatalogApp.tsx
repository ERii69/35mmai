"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import {
  useState,
  useEffect,
  useDeferredValue,
  useMemo,
  useRef,
  Suspense,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import {
  PartnerBadge,
  resolvePartnerLogoForTool,
} from "@/components/catalog/PartnerBadge";
import { CatalogFreshnessNotice } from "@/components/catalog/CatalogFreshnessNotice";
import { HomeSubscriptionOffer } from "@/components/catalog/HomeSubscriptionOffer";
import { Logo35mmAI } from "@/components/brand/Logo35mmAI";
import { BRAND_NAME_PRO } from "@/lib/brand/brand-identity";
import {
  BUDGET_PATH_FEATURE,
  BUDGET_PATH_MICRO,
  BUDGET_TEMPLATES_LABEL,
  WORKFLOWS_LABEL,
  budgetFitLabel,
} from "@/lib/catalog-labels";
import { AboutPageContent } from "@/components/about/AboutPageContent";
import { HowItWorksContent } from "@/components/how-it-works/HowItWorksContent";
import { ProMarketingTeaser } from "@/components/pro/ProMarketingTeaser";
import { BudgetSheetLinks } from "@/components/budget/BudgetSheetLinks";
import { useCatalogRoute } from "@/components/catalog/use-catalog-route";
import {
  CATALOG_PATHS,
  catalogBudgetPathHref,
  catalogToolPath,
  catalogToolsHref,
  catalogWorkflowsStageHref,
} from "@/lib/catalog-routes";
import {
  allTools,
  BUDGET_DEFAULT_LOW_ROWS,
  BUDGET_DEFAULT_MICRO_ROWS,
  budgetLinesFromPreset,
  getCatalogKind,
  getSpotlightToolForRole,
  pickSpotlightTool,
  getToolByRank,
  hasPartnerLink,
  parseMonthlyFromPrice,
  rehydrateKitEntry,
  rolesList,
  workflowStages,
  type CatalogKind,
  type Tool,
} from "@/app/data";

// Helper functions for Role selection
const getRoleDescription = (role: string): string => {
  const descriptions: Record<string, string> = {
    "Director": "Lead the creative vision, guide performances, and make key artistic decisions.",
    "DOP (Director of Photography)": "Shape the visual language through lighting, camera movement, and composition.",
    "1st Assistant Director": "Manage the set, keep the schedule on track, and coordinate the crew.",
    "2nd Assistant Director": "Handle background talent, paperwork, and daily logistics.",
    "Gaffer (Lighting)": "Design and execute the lighting plan to achieve the desired mood.",
    "Key Grip": "Oversee rigging, camera movement, and grip equipment.",
    "Script Supervisor": "Maintain continuity, track takes, and ensure script accuracy.",
    "Location Manager": "Find, secure, and manage filming locations.",
    "Production Designer": "Create the overall visual world — sets, props, and atmosphere.",
    "Costume Designer": "Design and source costumes that reflect characters and story.",
    "Make-up Artist": "Create character looks and maintain continuity throughout the shoot.",
    "Producer / Line Producer": "Oversee budget, schedule, and overall production management.",
    "Production Coordinator": "Handle logistics, paperwork, and crew coordination.",
    "Lawyer / Clearance": "Manage legal contracts, clearances, and rights.",
    "Editor": "Assemble footage, shape pacing, and build the emotional story.",
    "Sound Designer": "Create immersive audio, foley, and soundscapes.",
  };
  return descriptions[role] || "Contribute your expertise to bring the project to life.";
};

const getMobileRoleSummary = (role: string): string => {
  const source = getRoleDescription(role);
  if (source.length <= 84) return source;
  return `${source.slice(0, 81).trimEnd()}...`;
};

const getUseCaseText = (tool: any, maxLength?: number): string => {
  const source = (tool.shortDescription || tool.helps || "")
    .replace(/\s+/g, " ")
    .trim();
  if (!maxLength || source.length <= maxLength) return source;
  return `${source.slice(0, maxLength - 3).trimEnd()}...`;
};

const getMobileSummary = (tool: any): string => {
  const source = getUseCaseText(tool);
  if (source.length <= 96) return source;
  return `${source.slice(0, 93).trimEnd()}...`;
};


const cleanHowToStep = (step: string): string => {
  return step.replace(/^Step\s*\d+\s*:\s*/i, "").trim();
};

function catalogKindLabel(kind: CatalogKind): string {
  if (kind === "ai") return "AI-first";
  if (kind === "hub") return "Hub";
  if (kind === "software") return "Creative software";
  if (kind === "hardware") return "Hardware";
  return "Gear & retail";
}

function parseCatalogKind(raw: string | null): CatalogKind | null {
  if (
    raw === "ai" ||
    raw === "hub" ||
    raw === "software" ||
    raw === "gear" ||
    raw === "hardware"
  ) {
    return raw;
  }
  return null;
}

const toolsFilterSelectClass =
  "w-full cursor-pointer appearance-none rounded-2xl border border-[#333] bg-[#111] px-4 py-3 pr-10 text-left text-white focus:border-[#e11d48] focus:outline-none";


function exampleBlockLabel(kind: CatalogKind): string {
  return kind === "ai" || kind === "hub" ? "Prompt example" : "Use case example";
}

function catalogKindSummary(kind: CatalogKind): string {
  if (kind === "ai") {
    return "Generative or AI-heavy workflow tools (video, audio, images, VFX assistants).";
  }
  if (kind === "hub") {
    return "A workspace that calls other models. The badge marks the product, not a quality rank.";
  }
  if (kind === "software") {
    return "We use this label only for rare, mostly traditional listings marked explicitly in the catalog.";
  }
  if (kind === "hardware") {
    return "Physical production equipment (gimbals, rigs, etc.). Smart or tracking modes are optional device features—not an AI-first software product.";
  }
  return "Retailers for buying cameras, lenses, lighting, and post hardware—plan purchases next to rentals.";
}

function CatalogKindBadge({ tool }: { tool: Tool }) {
  const kind = getCatalogKind(tool);
  const cls =
    kind === "ai"
      ? "border-emerald-500/40 bg-emerald-950/40 text-emerald-200"
      : kind === "hub"
        ? "border-rose-500/40 bg-rose-950/40 text-rose-100"
        : kind === "software"
        ? "border-sky-500/35 bg-sky-950/35 text-sky-100"
        : kind === "hardware"
          ? "border-violet-500/45 bg-violet-950/45 text-violet-100"
          : "border-amber-500/40 bg-amber-950/40 text-amber-100";
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide leading-none ${cls}`}
    >
      {catalogKindLabel(kind)}
    </span>
  );
}

function toAbsoluteToolUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) return `https://${trimmed}`;
  return null;
}

function getCanonicalToolForLink(
  tool: Partial<Tool> & { catalogRank?: number }
): Tool | null {
  if (typeof tool.catalogRank === "number" && Number.isFinite(tool.catalogRank)) {
    return getToolByRank(tool.catalogRank) ?? null;
  }
  if (typeof tool.name === "string" && tool.name.trim()) {
    return allTools.find((candidate) => candidate.name === tool.name) ?? null;
  }
  return null;
}

function getToolHref(tool: Partial<Tool> & { catalogRank?: number }): string {
  const canonicalTool = getCanonicalToolForLink(tool);
  return (
    toAbsoluteToolUrl(tool.affiliateLink) ??
    toAbsoluteToolUrl(canonicalTool?.affiliateLink) ??
    toAbsoluteToolUrl(tool.link) ??
    toAbsoluteToolUrl(canonicalTool?.link) ??
    "#"
  );
}

function hasAffiliateLink(tool: Partial<Tool> & { catalogRank?: number }): boolean {
  const canonicalTool = getCanonicalToolForLink(tool);
  return Boolean(
    toAbsoluteToolUrl(tool.affiliateLink) ??
      toAbsoluteToolUrl(canonicalTool?.affiliateLink)
  );
}

/**
 * Same look as “Add all matches from this phase to My Kit” (emerald outline).
 * `!` utilities avoid inherited link/button colors turning these red on some layouts.
 */
const addToKitSameAsBulkPhaseBtnClass =
  "inline-flex items-center justify-center rounded-xl border !border-emerald-700/50 bg-emerald-950/30 px-4 py-2.5 text-base font-medium !text-emerald-400 hover:border-emerald-500 hover:!border-emerald-500 hover:bg-emerald-950/40 transition-colors";

const catalogNavBtnClass =
  "text-[#d1d5db] hover:text-[#e11d48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f]";

const catalogMobileMenuLinkClass =
  "block w-full rounded-2xl px-6 py-4 text-left text-lg font-medium text-white transition-all hover:bg-[#1a1a1a] hover:text-[#e11d48] active:scale-[0.98]";

function getTodayDisplayLabel(): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
}

function directorySearchQueryForWorkflowStage(stageTitle: string): string {
  if (stageTitle.includes("Pre-Production")) return "Pre-Prod";
  if (stageTitle === "Production") return "Production";
  if (stageTitle.includes("Post-Production")) return "Post-Prod";
  return "";
}

function focusAdjacentListboxOption(
  listbox: HTMLElement | null,
  current: HTMLElement,
  delta: number
) {
  if (!listbox) return;
  const opts = Array.from(
    listbox.querySelectorAll<HTMLElement>('[role="option"]')
  );
  const i = opts.indexOf(current);
  if (i < 0) return;
  opts[i + delta]?.focus();
}

function focusListboxEdge(listbox: HTMLElement | null, end: "start" | "end") {
  if (!listbox) return;
  const opts = listbox.querySelectorAll<HTMLElement>('[role="option"]');
  if (!opts.length) return;
  (end === "start" ? opts[0] : opts[opts.length - 1])?.focus();
}

function focusListboxOptionByOffset(
  listbox: HTMLElement | null,
  current: HTMLElement,
  delta: number
) {
  if (!listbox) return;
  const opts = Array.from(
    listbox.querySelectorAll<HTMLElement>('[role="option"]')
  );
  const i = opts.indexOf(current);
  if (i < 0) return;
  const next = Math.max(0, Math.min(opts.length - 1, i + delta));
  opts[next]?.focus();
}

export function CatalogApp({
  initialPath = "/",
  signedIn = false,
}: {
  initialPath?: string;
  signedIn?: boolean;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0f0f0f]" />}>
      <CatalogAppBody initialPath={initialPath} signedIn={signedIn} />
    </Suspense>
  );
}

function CatalogAppBody({
  initialPath = "/",
  signedIn = false,
}: {
  initialPath?: string;
  signedIn?: boolean;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { step, setStep, selectedTool, setSelectedTool, closeMobileMenu } =
    useCatalogRoute(initialPath);
  const budgetQuery = searchParams.get("budget");
  const stageQuery = searchParams.get("stage");
  const roleQuery = searchParams.get("role");
  const qQuery = searchParams.get("q");
  const kindQuery = searchParams.get("kind");
  const [selectedBudget, setSelectedBudget] = useState<string | null>(() => {
    if (budgetQuery === "micro") return "indie";
    if (budgetQuery === "feature") return "hollywood";
    return null;
  });
  const [selectedRole, setSelectedRole] = useState<string | null>(() =>
    roleQuery && rolesList.includes(roleQuery) ? roleQuery : null
  );
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [budgetMenuOpen, setBudgetMenuOpen] = useState(false);
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(() => qQuery ?? "");
  const [toast, setToast] = useState<{ message: string; tone: "ok" | "info" } | null>(null);
  const lastUpdatedLabel = getTodayDisplayLabel();

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const m = window.location.hash.match(/^#tool-rank-(\d+)$/);
    if (!m) return;
    const tool = getToolByRank(Number.parseInt(m[1], 10));
    if (tool) setSelectedTool(tool);
  }, [setSelectedTool]);

  useEffect(() => {
    if (budgetQuery === "micro") setSelectedBudget("indie");
    else if (budgetQuery === "feature") setSelectedBudget("hollywood");
    else if (budgetQuery === null || budgetQuery === "") setSelectedBudget(null);
  }, [budgetQuery]);

  useEffect(() => {
    if (roleQuery && rolesList.includes(roleQuery)) setSelectedRole(roleQuery);
    else if (!roleQuery) setSelectedRole(null);
  }, [roleQuery]);

  useEffect(() => {
    if (qQuery !== null) setSearchTerm(qQuery);
  }, [qQuery]);

  /** Filter tools by catalog kind (legend on All Tools). */
  const [catalogKindFilter, setCatalogKindFilter] = useState<CatalogKind | null>(
    () => parseCatalogKind(kindQuery)
  );

  useEffect(() => {
    setCatalogKindFilter(parseCatalogKind(kindQuery));
  }, [kindQuery]);

  const parsedStageQuery = Number.parseInt(stageQuery ?? "", 10);
  const [currentWorkflowStage, setCurrentWorkflowStage] = useState(() =>
    !Number.isNaN(parsedStageQuery) &&
    parsedStageQuery >= 0 &&
    parsedStageQuery < workflowStages.length
      ? parsedStageQuery
      : 0
  );
  useEffect(() => {
    if (stageQuery === null || stageQuery === "") {
      setCurrentWorkflowStage(0);
      return;
    }
    const n = Number.parseInt(stageQuery, 10);
    if (!Number.isNaN(n) && n >= 0 && n < workflowStages.length) {
      setCurrentWorkflowStage(n);
    }
  }, [stageQuery]);
  const [workflowStageReady, setWorkflowStageReady] = useState(false);
  const [workflowStageMenuOpen, setWorkflowStageMenuOpen] = useState(false);
  const [myKit, setMyKit] = useState<any[]>([]);
  const [kitDrawerOpen, setKitDrawerOpen] = useState(false);
  const [currency, setCurrency] = useState("USD");

  const CURRENCY_OPTIONS = [
  { value: "USD", label: "USD ($)" },
  { value: "EUR", label: "EUR (€)" },
  { value: "GBP", label: "GBP (£)" },
  { value: "CAD", label: "CAD (C$)" },
  { value: "AUD", label: "AUD (A$)" },
  ] as const;
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const isToolListingStep = step === 2 || step === 9;
  const indexedTools = useMemo(
    () =>
      allTools.map((tool) => {
        const priceLower = tool.price.toLowerCase();
        return {
          tool,
          searchIndex: [
            tool.name,
            tool.helps,
            tool.category,
            tool.roles.join(" "),
            tool.examplePrompt || "",
          ]
            .join(" ")
            .toLowerCase(),
          roleSet: new Set(tool.roles),
          isBudgetFriendlyHint:
            priceLower.includes("free") || priceLower.includes("tier"),
          parsedPrice: parseFloat(tool.price.match(/\d+/)?.[0] || "999"),
        };
      }),
    []
  );

  const searchLower = useMemo(
    () => deferredSearchTerm.toLowerCase().trim(),
    [deferredSearchTerm]
  );

  const listingRole =
    step === 9
      ? roleQuery && rolesList.includes(roleQuery)
        ? roleQuery
        : null
      : selectedRole;
  const listingBudget =
    step === 9
      ? budgetQuery === "micro"
        ? "indie"
        : budgetQuery === "feature"
          ? "hollywood"
          : null
      : selectedBudget;
  const listingKind = step === 9 ? parseCatalogKind(kindQuery) : catalogKindFilter;

  const filteredTools: Tool[] = useMemo(() => {
    if (!isToolListingStep) return [];
    return indexedTools
      .filter(({ tool, searchIndex, roleSet, isBudgetFriendlyHint, parsedPrice }) => {
        const matchesSearch = !searchLower || searchIndex.includes(searchLower);

        let matchesBudget = true;
        if (listingBudget === "indie") {
          matchesBudget =
            tool.budgetFit === "indie" ||
            tool.budgetFit === "both" ||
            isBudgetFriendlyHint ||
            parsedPrice <= 25;
        } else if (listingBudget === "hollywood") {
          matchesBudget =
            tool.budgetFit === "hollywood" || tool.budgetFit === "both";
        }

        const matchesRole = !listingRole || roleSet.has(listingRole);

        const matchesKind =
          !listingKind || getCatalogKind(tool) === listingKind;

        return matchesSearch && matchesBudget && matchesRole && matchesKind;
      })
      .map(({ tool }) => tool)
      .sort((a, b) => a.rank - b.rank);
  }, [
    indexedTools,
    isToolListingStep,
    searchLower,
    listingBudget,
    listingRole,
    listingKind,
  ]);

  const spotlightToolForRole = useMemo(() => {
    // A search follows the first match, so "VEO" still spotlights Google Veo.
    if (isToolListingStep && searchLower && filteredTools.length > 0) {
      return filteredTools[0];
    }
    if (isToolListingStep && selectedRole) {
      return pickSpotlightTool(filteredTools);
    }
    if (isToolListingStep) {
      return filteredTools.find((tool) => tool.spotlight) ?? null;
    }
    if (!selectedRole) return null;
    return getSpotlightToolForRole(selectedRole);
  }, [isToolListingStep, filteredTools, searchLower, selectedRole]);
// === CURRENCY HELPERS ===
  const currencySymbol = useMemo(() => {
    switch (currency) {
      case "EUR": return "€";
      case "GBP": return "£";
      case "CAD": return "C$";
      case "AUD": return "A$";
      default: return "$";
    }
  }, [currency]);

  const exchangeRate = useMemo(() => {
    const rates: Record<string, number> = {
      USD: 1,
      EUR: 0.92,
      GBP: 0.78,
      CAD: 1.39,
      AUD: 1.52,
    };
    return rates[currency] || 1;
  }, [currency]);

 // Helper to get monthly price from tool object
const getMonthlyPrice = (tool: any): number => {
  if (typeof tool.monthly === "number") return tool.monthly;
  if (tool.price) return parseMonthlyFromPrice(String(tool.price));
  return 0;
};

// Clean Add to My Kit function
const addToMyKit = (tool: any) => {
  if (myKit.some((t: any) => t.name === tool.name)) {
    setToast({ message: `${tool.name} is already in My Kit`, tone: "info" });
    return;
  }
  const toolWithPrice = {
    ...tool,
    catalogRank: tool.rank,
    monthly: getMonthlyPrice(tool),
    qty: 1,
  };
  setMyKit([...myKit, toolWithPrice]);
  setKitDrawerOpen(true);
  setToast({ message: `Added ${tool.name} to Kit`, tone: "ok" });
};

  const bulkAddWorkflowToolsToKit = (ranks: number[]) => {
    const unique = [...new Set(ranks)];
    const toAdd: any[] = [];
    let already = 0;
    let missing = 0;
    for (const rank of unique) {
      const tool = getToolByRank(rank);
      if (!tool) {
        missing++;
        continue;
      }
      if (myKit.some((t: any) => t.name === tool.name)) {
        already++;
        continue;
      }
      if (toAdd.some((t) => t.name === tool.name)) continue;
      toAdd.push({
        ...tool,
        catalogRank: tool.rank,
        monthly: getMonthlyPrice(tool),
        qty: 1,
      });
    }
    if (toAdd.length > 0) {
      setMyKit([...myKit, ...toAdd]);
      setKitDrawerOpen(true);
    }
    if (toAdd.length === 0 && already === 0 && missing === unique.length) {
      setToast({ message: "No matching tools to add", tone: "info" });
      return;
    }
    const parts: string[] = [];
    if (toAdd.length) parts.push(`${toAdd.length} added to My Kit`);
    if (already) parts.push(`${already} already in kit`);
    if (missing) parts.push(`${missing} invalid catalog rank`);
    setToast({ message: parts.join(" · "), tone: toAdd.length ? "ok" : "info" });
  };

  const [microTools, setMicroTools] = useState<any[]>(() =>
    budgetLinesFromPreset(BUDGET_DEFAULT_MICRO_ROWS)
  );

  const [lowTools, setLowTools] = useState<any[]>(() =>
    budgetLinesFromPreset(BUDGET_DEFAULT_LOW_ROWS)
  );

  const microTotal = useMemo(
    () =>
      microTools.reduce(
        (sum, t) => sum + (t.monthly || 0) * (t.qty || 1) * exchangeRate,
        0
      ),
    [microTools, exchangeRate]
  );
  const lowTotal = useMemo(
    () =>
      lowTools.reduce(
        (sum, t) => sum + (t.monthly || 0) * (t.qty || 1) * exchangeRate,
        0
      ),
    [lowTools, exchangeRate]
  );
  const kitTotal = useMemo(
    () =>
      myKit.reduce(
        (sum, tool) => sum + getMonthlyPrice(tool) * (tool.qty || 1) * exchangeRate,
        0
      ),
    [myKit, exchangeRate]
  );

  const [microTraditional, setMicroTraditional] = useState(4000);
  const [lowTraditional, setLowTraditional] = useState(25000);

useEffect(() => {
  if (selectedRole) localStorage.setItem("selectedRole", selectedRole);
}, [selectedRole]);

useEffect(() => {
  if (selectedBudget) localStorage.setItem("selectedBudget", selectedBudget);
}, [selectedBudget]);
  // Auto-import from My Kit → Budget Templates when entering Step 5
useEffect(() => {
  if (step === 5 && myKit.length > 0) {
    const toolsToAdd = myKit.map((tool) => ({
      ...tool,
      qty: 1,
      monthly: parseMonthlyFromPrice(String(tool.price ?? "")),
      category: tool.category || "General",
    }));

    setMicroTools((prev) => {
      const next = [...prev];
      toolsToAdd.forEach((tool) => {
        if (!next.some((t) => t.name === tool.name)) {
          next.push(tool);
        }
      });
      return next;
    });

    setLowTools((prev) => {
      const next = [...prev];
      toolsToAdd.forEach((tool) => {
        if (!next.some((t) => t.name === tool.name)) {
          next.push(tool);
        }
      });
      return next;
    });
  }
}, [step, myKit]);

// Load My Kit from localStorage when the app starts. `/` always opens on the
// landing page — do not restore lastStep (same URL was showing role/tools).
// State (not a ref) so saving waits for the render that holds the loaded kit.
const [kitLoaded, setKitLoaded] = useState(false);

useEffect(() => {
  const savedKit = localStorage.getItem("myKit");
  if (savedKit) {
    try {
      const parsed = JSON.parse(savedKit);
      if (Array.isArray(parsed)) {
        setMyKit(parsed.map((item) => rehydrateKitEntry(item) as any));
      }
    } catch {
      console.error("Failed to load My Kit from localStorage");
    }
  }
  setKitLoaded(true);
}, []);

useEffect(() => {
  if (!kitLoaded) return;
  localStorage.setItem("myKit", JSON.stringify(myKit));
}, [kitLoaded, myKit]);

  const roleFilterRootRef = useRef<HTMLDivElement>(null);
  const budgetFilterRootRef = useRef<HTMLDivElement>(null);
  const currencyFilterRootRef = useRef<HTMLDivElement>(null);
  const roleListboxRef = useRef<HTMLDivElement>(null);
  const budgetListboxRef = useRef<HTMLDivElement>(null);
  const roleTriggerRef = useRef<HTMLButtonElement>(null);
  const budgetTriggerRef = useRef<HTMLButtonElement>(null);
  const currencyTriggerRef = useRef<HTMLButtonElement>(null);
  const workflowStageFilterRootRef = useRef<HTMLDivElement>(null);
  const workflowStageTriggerRef = useRef<HTMLButtonElement>(null);
  const wasOnWorkflowsRef = useRef(false);
  const workflowKeyboardRootRef = useRef<HTMLDivElement>(null);
  const toolModalRef = useRef<HTMLDivElement>(null);
  const toolModalCloseButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!roleMenuOpen && !budgetMenuOpen && !currencyMenuOpen && !workflowStageMenuOpen)
      return;
    const onPointerDown = (e: PointerEvent) => {
      const n = e.target as Node;
      if (roleFilterRootRef.current?.contains(n)) return;
      if (budgetFilterRootRef.current?.contains(n)) return;
      if (currencyFilterRootRef.current?.contains(n)) return;
      if (workflowStageFilterRootRef.current?.contains(n)) return;
      setRoleMenuOpen(false);
      setBudgetMenuOpen(false);
      setCurrencyMenuOpen(false);
      setWorkflowStageMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [roleMenuOpen, budgetMenuOpen, currencyMenuOpen, workflowStageMenuOpen]);

  useEffect(() => {
    if (!roleMenuOpen && !budgetMenuOpen && !currencyMenuOpen && !workflowStageMenuOpen)
      return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      const hadRole = roleMenuOpen;
      const hadBudget = budgetMenuOpen;
      const hadCurrency = currencyMenuOpen;
      const hadWorkflowStage = workflowStageMenuOpen;
      setRoleMenuOpen(false);
      setBudgetMenuOpen(false);
      setCurrencyMenuOpen(false);
      setWorkflowStageMenuOpen(false);
      window.requestAnimationFrame(() => {
        if (hadRole) roleTriggerRef.current?.focus();
        else if (hadBudget) budgetTriggerRef.current?.focus();
        else if (hadCurrency) currencyTriggerRef.current?.focus();
        else if (hadWorkflowStage) workflowStageTriggerRef.current?.focus();
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [roleMenuOpen, budgetMenuOpen, currencyMenuOpen, workflowStageMenuOpen]);

  useEffect(() => {
    if (step !== 5) setCurrencyMenuOpen(false);
    if (step !== 4) setWorkflowStageMenuOpen(false);
  }, [step]);

  useEffect(() => {
    setWorkflowStageReady(true);
  }, []);

  useEffect(() => {
    if (!workflowStageReady) return;
    localStorage.setItem("workflowStage", String(currentWorkflowStage));
  }, [currentWorkflowStage, workflowStageReady]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onWorkflows = step === 4;
    const justEntered = onWorkflows && !wasOnWorkflowsRef.current;
    wasOnWorkflowsRef.current = onWorkflows;

    if (!onWorkflows) return;

    if (justEntered) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [step]);

  useEffect(() => {
    if (step !== 4) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT"))
        return;
      const root = workflowKeyboardRootRef.current;
      if (!root) return;
      const active = document.activeElement as Node | null;
      if (active && active !== document.body && !root.contains(active)) return;
      e.preventDefault();
      if (e.key === "ArrowLeft") {
        const next = Math.max(0, currentWorkflowStage - 1);
        if (next === currentWorkflowStage) return;
        setCurrentWorkflowStage(next);
        router.push(catalogWorkflowsStageHref(next), { scroll: false });
      } else {
        const next = Math.min(workflowStages.length - 1, currentWorkflowStage + 1);
        if (next === currentWorkflowStage) return;
        setCurrentWorkflowStage(next);
        router.push(catalogWorkflowsStageHref(next), { scroll: false });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, currentWorkflowStage, router]);

  useEffect(() => {
    if (!selectedTool) {
      lastFocusedElementRef.current?.focus();
      lastFocusedElementRef.current = null;
      return;
    }
    lastFocusedElementRef.current = document.activeElement as HTMLElement | null;
    const id = window.requestAnimationFrame(() => {
      toolModalCloseButtonRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(id);
  }, [selectedTool]);

  useEffect(() => {
    if (!selectedTool) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setSelectedTool(null);
        return;
      }
      if (e.key !== "Tab") return;
      const modal = toolModalRef.current;
      if (!modal) return;
      const focusable = Array.from(
        modal.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedTool, setSelectedTool]);

  const onRoleOptionKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    const { key } = e;
    if (key === "ArrowDown") {
      e.preventDefault();
      focusAdjacentListboxOption(roleListboxRef.current, e.currentTarget, 1);
    } else if (key === "ArrowUp") {
      e.preventDefault();
      focusAdjacentListboxOption(roleListboxRef.current, e.currentTarget, -1);
    } else if (key === "PageDown") {
      e.preventDefault();
      focusListboxOptionByOffset(roleListboxRef.current, e.currentTarget, 5);
    } else if (key === "PageUp") {
      e.preventDefault();
      focusListboxOptionByOffset(roleListboxRef.current, e.currentTarget, -5);
    } else if (key === "Home") {
      e.preventDefault();
      focusListboxEdge(roleListboxRef.current, "start");
    } else if (key === "End") {
      e.preventDefault();
      focusListboxEdge(roleListboxRef.current, "end");
    }
  };

  const onBudgetOptionKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    const { key } = e;
    if (key === "ArrowDown") {
      e.preventDefault();
      focusAdjacentListboxOption(budgetListboxRef.current, e.currentTarget, 1);
    } else if (key === "ArrowUp") {
      e.preventDefault();
      focusAdjacentListboxOption(budgetListboxRef.current, e.currentTarget, -1);
    } else if (key === "PageDown") {
      e.preventDefault();
      focusListboxOptionByOffset(budgetListboxRef.current, e.currentTarget, 2);
    } else if (key === "PageUp") {
      e.preventDefault();
      focusListboxOptionByOffset(budgetListboxRef.current, e.currentTarget, -2);
    } else if (key === "Home") {
      e.preventDefault();
      focusListboxEdge(budgetListboxRef.current, "start");
    } else if (key === "End") {
      e.preventDefault();
      focusListboxEdge(budgetListboxRef.current, "end");
    }
  };

  const selectRoleFilterOption = (role: string | null) => {
    setSelectedRole(role);
    setRoleMenuOpen(false);
    window.requestAnimationFrame(() => roleTriggerRef.current?.focus());
  };

  const selectBudgetFilterOption = (budget: "indie" | "hollywood" | null) => {
    setSelectedBudget(budget);
    setBudgetMenuOpen(false);
    window.requestAnimationFrame(() => budgetTriggerRef.current?.focus());
  };

  const handleStartOver = () => {
    setStep(0);
    setSelectedBudget(null);
    setSelectedRole(null);
    setSearchTerm("");
    setCurrentWorkflowStage(0);
    localStorage.setItem("workflowStage", "0");
  };

  const openMobileMenu = () => setStep(8);

  const goWorkflowStage = (index: number) => {
    setCurrentWorkflowStage(index);
    setWorkflowStageMenuOpen(false);
  };

  const budgetTier =
    selectedBudget === "indie"
      ? "micro"
      : selectedBudget === "hollywood"
        ? "feature"
        : null;

  const toolsHrefFor = (overrides: {
    q?: string | null;
    role?: string | null;
    kind?: CatalogKind | null;
    budget?: "micro" | "feature" | null;
  }) =>
    catalogToolsHref({
      q: overrides.q !== undefined ? overrides.q : qQuery,
      role: overrides.role !== undefined ? overrides.role : roleQuery,
      kind: overrides.kind !== undefined ? overrides.kind : parseCatalogKind(kindQuery),
      budget:
        overrides.budget !== undefined
          ? overrides.budget
          : budgetQuery === "micro" || budgetQuery === "feature"
            ? budgetQuery
            : null,
    });

 return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#f5f5f5] font-sans relative">

      {/* Film Grain - Full screen */}
      <div className="film-grain absolute inset-0 opacity-[0.04] pointer-events-none" />

      {/* GLOBAL WRAPPER — pt reserves space for fixed header (sticky breaks under overflow-x on ancestors) */}
      <div className="relative z-10 flex min-h-screen flex-col pt-[calc(4.25rem+env(safe-area-inset-top))] md:pt-[calc(5.25rem+env(safe-area-inset-top))]">

{/* GLOBAL NAVIGATION + LOGO */}
<header className="fixed inset-x-0 top-0 z-40 border-b border-[#333] bg-[#0f0f0f]/95 pt-[env(safe-area-inset-top)] backdrop-blur-sm">
  <div className="flex items-center gap-3 px-4 py-2 sm:px-6 md:py-2.5">
  {/* Left: Logo — shrink-0 so the flex menu cannot cover it */}
  <div className="shrink-0">
    <Logo35mmAI
      className="h-[28px] text-[28px] md:h-[40px] md:text-[40px]"
      href="/"
      aria-label="Go to home"
    />
  </div>

  {/* Flex menu fills leftover width; wraps instead of overlapping the logo */}
  <nav
    className="hidden min-w-0 flex-1 flex-nowrap items-center justify-end gap-x-1 text-sm xl:flex xl:justify-center xl:gap-x-3"
    aria-label="Primary"
  >
    <Button variant="ghost" size="sm" asChild className={catalogNavBtnClass}>
      <Link
        href={CATALOG_PATHS.home}
        onClick={() => setStep(0)}
        aria-current={step === 0 ? "page" : undefined}
      >
        Home
      </Link>
    </Button>
    <Button variant="ghost" size="sm" asChild className={catalogNavBtnClass}>
      <Link href={`${CATALOG_PATHS.about}#how-it-works`}>How it works</Link>
    </Button>
    <Button variant="ghost" size="sm" asChild className={catalogNavBtnClass}>
      <Link href={CATALOG_PATHS.tools} aria-current={step === 9 || step === 2 ? "page" : undefined}>
        All Tools
      </Link>
    </Button>
    <Button variant="ghost" size="sm" asChild className={catalogNavBtnClass}>
      <Link href={CATALOG_PATHS.workflows} aria-current={step === 4 ? "page" : undefined}>
        {WORKFLOWS_LABEL}
      </Link>
    </Button>
    <Button variant="ghost" size="sm" asChild className={catalogNavBtnClass}>
      <Link href={CATALOG_PATHS.budgetTemplates} aria-current={step === 5 ? "page" : undefined}>
        {BUDGET_TEMPLATES_LABEL}
      </Link>
    </Button>
    <Button variant="ghost" size="sm" asChild className={catalogNavBtnClass}>
      <Link href={CATALOG_PATHS.kit} aria-current={step === 7 ? "page" : undefined}>
        My Kit
      </Link>
    </Button>
    <Button
      variant="ghost"
      size="sm"
      asChild
      className="border border-[#e11d48]/30 text-[#d1d5db] hover:border-[#e11d48] hover:text-[#e11d48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f]"
    >
      <Link href="/pro">✨ {BRAND_NAME_PRO}</Link>
    </Button>
    <Button variant="ghost" size="sm" asChild className={catalogNavBtnClass}>
      <Link href={CATALOG_PATHS.about}>About</Link>
    </Button>
  </nav>

  {/* Hamburger below xl — full nav needs more than tablet portrait width */}
  <div className="ml-auto flex shrink-0 items-center xl:hidden">
    <button
      type="button"
      onClick={openMobileMenu}
      className="p-1.5 text-2xl leading-none text-white"
      aria-label="Open menu"
    >
      ☰
    </button>
  </div>
  </div>
</header>
{/* Floating My Kit Sidebar (hidden on My Kit page — full list is already on screen) */}
        {myKit.length > 0 && step !== 7 && (
          kitDrawerOpen ? (
          <div className="hidden md:block fixed right-6 top-[calc(4.75rem+env(safe-area-inset-top))] z-50 max-h-[70vh] w-80 overflow-auto rounded-3xl border border-[#333] bg-[#111] p-6 shadow-2xl">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <span className="font-medium text-lg">My Kit ({myKit.length})</span>
              <div className="flex items-center gap-3">
                <Link
                  href={CATALOG_PATHS.kit}
                  className="text-sm font-medium text-[#a3a3a3] transition-colors hover:text-white"
                >
                  Open
                </Link>
                <button
                  type="button"
                  onClick={() => setKitDrawerOpen(false)}
                  className="text-sm font-medium text-[#a3a3a3] transition-colors hover:text-white"
                >
                  Hide
                </button>
                <button 
                  onClick={() => setMyKit([])}
                  className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Tool List */}
            <div className="space-y-3">
              {myKit.map((tool, index) => (
                <div 
                  key={index} 
                  className="flex justify-between items-center bg-[#1a1a1a] p-4 rounded-2xl group"
                >
                  <div className="flex-1 pr-4">
                    <div className="font-medium text-base">{tool.name}</div>
                    <div className="text-xs text-[#888] line-clamp-1">{tool.helps}</div>
                  </div>
                  <button 
                    onClick={() => setMyKit(myKit.filter((_, i) => i !== index))}
                    className="text-red-500 hover:text-red-600 opacity-70 hover:opacity-100 transition-all p-1"
                  >
                    <X size={22} />
                  </button>
                </div>
              ))}
            </div>
          </div>
          ) : (
          <button
            type="button"
            onClick={() => setKitDrawerOpen(true)}
            className="hidden md:flex fixed right-4 top-[calc(4.75rem+env(safe-area-inset-top))] z-50 h-11 w-11 items-center justify-center rounded-full border border-[#333] bg-[#111] text-sm font-semibold text-white shadow-2xl hover:border-[#e11d48]/60"
            aria-label={`My Kit, ${myKit.length} saved ${myKit.length === 1 ? "tool" : "tools"}`}
            title="My Kit"
          >
            {myKit.length}
          </button>
          )
        )}
        {/* Main Content Area — flex column + min-h-0 so My Kit (empty) can flex between header and footer */}
        <div
          className={`flex min-h-0 flex-1 flex-col px-4 sm:px-6 ${step === 0 ? "py-2 md:py-8" : "py-8"} ${[2, 3, 5, 7, 9, 10].includes(step) ? "pb-28 md:pb-8" : ""}`}
        >

{/* === STEP 0: LANDING PAGE - FINAL FIXED VERSION === */}
{step === 0 && (
  <div className="min-h-0 bg-[#0f0f0f] text-[#f5f5f5] relative overflow-hidden flex flex-col">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.03)_0%,transparent_70%)] pointer-events-none" />

    <div className="flex-1 flex flex-col justify-between pt-3 md:pt-8 px-4 md:px-6">
      {signedIn ? null : <HomeSubscriptionOffer />}

      {/* Headline - ABOVE on Desktop, BELOW on Mobile */}
      <div className="text-center mb-4 md:mb-16 order-1 md:order-1 min-w-0 w-full max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-7xl font-bold tracking-tighter leading-none mb-3 md:mb-6">
          Cut costs.<br className="md:hidden" /> Elevate your film.
        </h1>
        <p className="text-sm md:text-xl text-[#d1d5db]">
          Plan gear and post with mostly AI-first tools and retailer picks built for independent productions from script to screen.
        </p>
        <CatalogFreshnessNotice className="mx-auto mt-4 max-w-2xl" />
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`${CATALOG_PATHS.about}#how-it-works`}
            className="min-h-[44px] inline-flex items-center rounded-xl border border-[#444] bg-[#111] px-4 py-2 text-sm font-medium text-[#d1d5db] transition-colors hover:border-[#e11d48]/70 hover:text-white"
          >
            How it works
          </Link>
          <Link
            href="/pro"
            className="min-h-[44px] inline-flex items-center rounded-xl border border-[#E30613]/35 px-4 py-2 text-sm font-medium text-[#d1d5db] transition-colors hover:border-[#E30613] hover:text-white"
          >
            {BRAND_NAME_PRO}
          </Link>
        </div>
      </div>

      {/* Budget Cards */}
      <div className="grid md:grid-cols-2 gap-3 md:gap-8 order-2 md:order-2 max-w-5xl mx-auto w-full">
        
        {/* Micro Budget */}
        <Link
          href={catalogBudgetPathHref("micro")}
          onClick={() => setSelectedBudget("indie")}
          className="group rounded-3xl border border-[#333] bg-[#111] p-4 md:p-8 text-left no-underline text-inherit transition-all hover:border-emerald-500"
        >
          <div className="text-emerald-400 text-xs font-medium tracking-wider mb-3">
            {BUDGET_PATH_MICRO.toUpperCase()}
          </div>
          <h3 className="text-lg md:text-3xl font-bold mb-2 md:mb-4">{BUDGET_PATH_MICRO}</h3>
          <p className="text-[#888] text-xs md:text-base mb-3 md:mb-8">Under ~$5,000 • Fast, free & cheap tools</p>
          <span className="block w-full rounded-2xl bg-emerald-600 py-2.5 md:py-4 text-center text-sm md:text-base font-medium transition-colors group-hover:bg-emerald-700">
            Start {BUDGET_PATH_MICRO} Path
          </span>
        </Link>

        {/* Indie Feature */}
        <Link
          href={catalogBudgetPathHref("feature")}
          onClick={() => setSelectedBudget("hollywood")}
          className="group rounded-3xl border border-[#333] bg-[#111] p-4 md:p-8 text-left no-underline text-inherit transition-all hover:border-yellow-500"
        >
          <div className="text-yellow-400 text-xs font-medium tracking-wider mb-3">
            {BUDGET_PATH_FEATURE.toUpperCase()}
          </div>
          <h3 className="text-lg md:text-3xl font-bold mb-2 md:mb-4">{BUDGET_PATH_FEATURE}</h3>
          <p className="text-[#888] text-xs md:text-base mb-3 md:mb-8">~$5K – $30K • Cinematic polish</p>
          <span className="block w-full rounded-2xl bg-yellow-600 py-2.5 md:py-4 text-center text-sm md:text-base font-medium transition-colors group-hover:bg-yellow-700">
            Start {BUDGET_PATH_FEATURE} Path
          </span>
        </Link>
      </div>

    </div>
  </div>
)}
{/* === STEP 9: ALL TOOLS PAGE === */}
{step === 9 && (
  <div className="min-h-screen bg-[#0f0f0f] text-[#f5f5f5] py-8 md:py-10 px-4 relative">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.03)_0%,transparent_70%)] pointer-events-none" />

    <div className="max-w-6xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold mb-3">All Tools</h1>
        <p className="text-[#d1d5db] text-base md:text-xl mb-2">
          Browse all <span className="font-semibold text-white">{allTools.length}</span>{" "}
          picks for your production, <span className="text-white">not only AI</span>
        </p>
        <CatalogFreshnessNotice className="mx-auto mb-4 max-w-2xl" />
        <div className="mx-auto mb-4 grid max-w-5xl grid-cols-2 gap-2 rounded-2xl border border-[#2a2a2a] bg-[#111]/90 p-3 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5 lg:gap-3 lg:p-4">
          {(
            [
              {
                id: "ai" as const,
                label: "AI-first",
                on: "border-emerald-500/55 bg-emerald-950/30 ring-2 ring-emerald-500/35",
                text: "text-emerald-300",
              },
              {
                id: "hub" as const,
                label: "Hub",
                on: "border-rose-500/55 bg-rose-950/30 ring-2 ring-rose-500/35",
                text: "text-rose-200",
              },
              {
                id: "hardware" as const,
                label: "Hardware",
                on: "border-violet-500/55 bg-violet-950/30 ring-2 ring-violet-500/35",
                text: "text-violet-300",
              },
              {
                id: "software" as const,
                label: "Creative software",
                on: "border-sky-500/55 bg-sky-950/25 ring-2 ring-sky-500/35",
                text: "text-sky-200",
              },
              {
                id: "gear" as const,
                label: "Gear & retail",
                on: "border-amber-500/55 bg-amber-950/25 ring-2 ring-amber-500/35",
                text: "text-amber-200",
              },
            ] as const
          ).map((chip) => {
            const active = catalogKindFilter === chip.id;
            return (
              <Link
                key={chip.id}
                href={toolsHrefFor({ kind: active ? null : chip.id })}
                scroll={false}
                aria-pressed={active}
                className={`flex min-h-[52px] w-full items-center justify-center rounded-xl border px-4 py-3 text-center no-underline transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48]/60 sm:justify-start sm:text-left ${
                  active
                    ? chip.on
                    : "border-transparent hover:border-[#333] hover:bg-[#151515]"
                }`}
              >
                <span className={`text-lg font-semibold leading-tight sm:text-xl ${chip.text}`}>
                  {chip.label}
                </span>
              </Link>
            );
          })}
        </div>
        <p className="text-sm text-[#888]" suppressHydrationWarning>
          Last updated: {lastUpdatedLabel}
        </p>
      </div>

      {/* Filters + Search */}
      <div className="sticky top-[calc(4.25rem+env(safe-area-inset-top))] z-40 -mx-2 mb-6 rounded-2xl bg-[#0f0f0f]/95 px-2 py-3 backdrop-blur-sm md:static md:mx-0 md:mb-8 md:bg-transparent md:p-0 md:backdrop-blur-none md:top-auto md:z-auto">
      <div className="flex flex-col md:flex-row gap-4 mb-4 md:mb-6 max-w-md mx-auto">
        <div className="relative flex-1">
          <select
            aria-label="Filter by production role"
            value={
              roleQuery && rolesList.includes(roleQuery) ? roleQuery : ""
            }
            onChange={(e) => {
              const role = e.target.value || null;
              setSelectedRole(role);
              router.push(toolsHrefFor({ role }), { scroll: false });
            }}
            className={toolsFilterSelectClass}
          >
            <option value="">All Roles</option>
            {rolesList.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#888]" aria-hidden>
            ▼
          </span>
        </div>

        <div className="relative flex-1">
          <select
            aria-label="Filter by budget tier"
            value={
              budgetQuery === "micro" || budgetQuery === "feature"
                ? budgetQuery
                : ""
            }
            onChange={(e) => {
              const budget =
                e.target.value === "micro" || e.target.value === "feature"
                  ? e.target.value
                  : null;
              setSelectedBudget(
                budget === "micro" ? "indie" : budget === "feature" ? "hollywood" : null
              );
              router.push(toolsHrefFor({ budget }), { scroll: false });
            }}
            className={toolsFilterSelectClass}
          >
            <option value="">All Budgets</option>
            <option value="micro">{BUDGET_PATH_MICRO}</option>
            <option value="feature">{BUDGET_PATH_FEATURE}</option>
          </select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#888]" aria-hidden>
            ▼
          </span>
        </div>
      </div>
      <div className="relative mx-auto mb-3 max-w-2xl">
        <Search className="absolute left-4 top-3.5 text-[#888]" size={20} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by tool, role, or use case..."
          className="w-full rounded-2xl border border-[#333] bg-[#111] py-3.5 pl-12 pr-11 text-white placeholder-[#666] focus:border-[#e11d48] focus:outline-none"
        />
        {searchTerm.trim() && (
          <button
            type="button"
            aria-label="Clear tool search"
            onClick={() => setSearchTerm("")}
            className="absolute right-3 top-2.5 rounded-lg p-1.5 text-[#888] transition-colors hover:text-[#e11d48]"
          >
            <X size={18} />
          </button>
        )}
      </div>
      <p className="text-center text-xs text-[#888] md:text-sm">
        Showing <span className="font-medium text-white">{filteredTools.length}</span> of {allTools.length} tools
      </p>
      </div>

      {/* Spotlight - Fixed + Matching Step 2 Style */}
      {spotlightToolForRole && (
          <div className="mb-10 md:mb-12 bg-gradient-to-br from-[#1a1a1a] to-[#111] border border-[#e11d48]/30 rounded-3xl p-5 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-4 py-1 bg-[#e11d48] text-white text-xs font-medium rounded-full">SPOTLIGHT</div>
              <div className="text-[#e11d48] text-sm">
                {selectedRole
                  ? hasPartnerLink(spotlightToolForRole)
                    ? `Partner pick for ${selectedRole}`
                    : `Top pick for ${selectedRole}`
                  : "New in the catalog"}
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-semibold mb-3">{spotlightToolForRole.name}</h3>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {hasPartnerLink(spotlightToolForRole) ? (
                    <PartnerBadge tool={spotlightToolForRole} />
                  ) : null}
                  <CatalogKindBadge tool={spotlightToolForRole} />
                  <span className="text-xs text-[#737373]">{spotlightToolForRole.category}</span>
                </div>
                <p className="text-[#d1d5db] mb-6">{getUseCaseText(spotlightToolForRole, 180)}</p>
              </div>

              <div className="flex flex-col gap-3 w-full md:w-auto min-w-0 md:min-w-[200px]">
                <Link
                  href={catalogToolPath(spotlightToolForRole)}
                  className="bg-black border border-[#e11d48] text-[#e11d48] hover:bg-[#1a1a1a] px-5 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap w-full md:w-auto transition-colors text-center"
                >
                  Tool Details
                </Link>
                <button 
                  onClick={() => addToMyKit(spotlightToolForRole)}
                  className={`min-h-[44px] w-full whitespace-nowrap px-5 py-2.5 md:min-h-0 md:w-auto ${addToKitSameAsBulkPhaseBtnClass}`}
                >
                  Add to Kit
                </button>
              </div>
            </div>
          </div>
      )}

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {filteredTools.length > 0 ? (
          filteredTools.map((tool: any) => (
            <div key={tool.rank} className="rounded-3xl border border-[#333] bg-[#111] p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#333] bg-[#1a1a1a] px-2.5 py-1 text-[11px] font-medium text-[#d1d5db]">
                  #{tool.rank}
                </span>
                <div className="flex flex-shrink-0 flex-wrap items-center justify-end gap-1.5">
                  <CatalogKindBadge tool={tool} />
                  <span className="rounded-full bg-[#1a1a1a] px-2.5 py-1 text-[11px] text-[#aaa]">
                    {tool.category}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={getToolHref(tool)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tool.name} website (opens in new tab)`}
                  className="block text-lg font-semibold text-white hover:text-[#e11d48]"
                >
                  {tool.name}
                </a>
                {hasAffiliateLink(tool) && <PartnerBadge tool={tool} compact />}
              </div>
              <div className="mt-2 text-sm font-medium text-emerald-400">{tool.price}</div>
              <p className="mt-2 text-sm leading-relaxed text-[#d1d5db] line-clamp-2">{getMobileSummary(tool)}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tool.roles.slice(0, 1).map((role: string, i: number) => (
                  <span key={i} className="rounded-full bg-[#1a1a1a] px-2.5 py-0.5 text-xs text-[#bfbfbf]">
                    {role}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <Link
                  href={catalogToolPath(tool)}
                  className="flex-1 min-h-[44px] rounded-xl border border-[#e11d48]/40 bg-black px-3 py-2 text-center text-sm font-medium text-[#e11d48] transition-colors hover:bg-[#1a1a1a]"
                >
                  Tool Details
                </Link>
                <button
                  type="button"
                  onClick={() => addToMyKit(tool)}
                  className={`flex-1 min-h-[44px] px-3 py-2 ${addToKitSameAsBulkPhaseBtnClass}`}
                >
                  Add to Kit
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-[#111] border border-[#333] rounded-3xl p-8 text-center text-[#888]">
            No tools match your current filters.
          </div>
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-[#111] border border-[#333] rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] border-separate border-spacing-0">
          <thead className="border-b border-[#333]">
            <tr>
              <th className="px-6 py-5 text-left font-medium text-[#888]">Tool</th>
              <th className="px-6 py-5 text-left font-medium text-[#888]">Kind</th>
              <th className="px-6 py-5 text-left font-medium text-[#888]">Stage</th>
              <th className="px-6 py-5 text-left font-medium text-[#888]">Use Case</th>
              <th className="px-6 py-5 text-left font-medium text-[#888]">Price</th>
              <th className="sticky right-0 z-30 min-w-[13rem] bg-[#111] px-4 py-5 text-right text-sm font-medium text-[#888]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTools.length > 0 ? (
              filteredTools.map((tool: any) => (
                <tr
                  key={tool.rank}
                  id={`tool-rank-${tool.rank}`}
                  className="group scroll-mt-24 border-b border-[#222] transition-colors hover:bg-[#1a1a1a]"
                >
                  <td className="px-6 py-6 font-medium">
                    <div className="flex flex-wrap items-center gap-2">
                      <a 
                        href={getToolHref(tool)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label={`${tool.name} website (opens in new tab)`}
                        className="text-[#e11d48] hover:underline hover:text-red-400 transition-colors"
                      >
                        {tool.name}
                      </a>
                      {hasAffiliateLink(tool) && <PartnerBadge tool={tool} />}
                    </div>
                  </td>
                  <td className="px-6 py-6 align-middle">
                    <div className="flex items-center">
                      <CatalogKindBadge tool={tool} />
                    </div>
                  </td>
                  <td className="px-6 py-6 align-middle text-[#888]">{tool.category}</td>
                  <td className="px-6 py-6 align-middle text-[#d1d5db]">
                    {getUseCaseText(tool, 140)}
                  </td>
                  <td className="px-6 py-6 align-middle text-[#888]">{tool.price}</td>
                  <td className="sticky right-0 z-20 min-w-[13rem] bg-[#111] px-4 py-6 text-right align-middle transition-colors group-hover:bg-[#1a1a1a]">
                    <div className="flex flex-col items-end gap-2 sm:flex-row sm:justify-end sm:gap-4">
                      <Link
                        href={catalogToolPath(tool)}
                        className="shrink-0 text-[#e11d48] hover:underline text-sm font-medium"
                      >
                        Tool Details
                      </Link>
                      <button 
                        onClick={() => addToMyKit(tool)}
                        type="button"
                        className={`shrink-0 whitespace-nowrap px-4 py-2.5 ${addToKitSameAsBulkPhaseBtnClass}`}
                      >
                        Add to Kit
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-20 text-center text-[#888]">
                  No tools match your current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  </div>
)}
{step === 10 && <HowItWorksContent variant="embedded" onNavigate={setStep} />}
{/* === STEP 1: CHOOSE YOUR ROLE === */}
{step === 1 && (
  <div className="min-h-screen bg-[#0f0f0f] text-[#f5f5f5] py-12 px-6 relative overflow-hidden">
    {/* Film Grain */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.03)_0%,transparent_70%)] pointer-events-none" />

    <div className="max-w-5xl mx-auto relative z-10">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">Choose Your Role</h1>
        <p className="text-[#d1d5db] text-xl">
          We&apos;ll surface the most relevant picks for your role—mostly AI-first tools and gear retailers
        </p>
        
        {/* Bigger Selected Path */}
        {selectedBudget && (
          <p className="mt-6 text-2xl font-medium">
            Budget Path: <span className="text-[#e11d48]">{budgetFitLabel(selectedBudget)}</span>
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {rolesList.map((role, index) => (
          <Link
            key={role}
            href={catalogToolsHref({ role, budget: budgetTier })}
            onClick={() => setSelectedRole(role)}
            className={`group rounded-3xl border bg-[#111] p-4 text-left no-underline text-inherit transition-all hover:scale-[1.02] md:p-8 ${
              selectedRole === role 
                ? "border-[#e11d48] shadow-xl shadow-[#e11d48]/20" 
                : "border-[#333] hover:border-[#555]"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded-full border border-[#333] bg-[#1a1a1a] px-2.5 py-1 text-[11px] font-medium text-[#d1d5db]">
                #{index + 1}
              </span>
              {selectedRole === role && (
                <span className="rounded-full bg-[#e11d48]/20 px-2.5 py-1 text-[11px] font-medium text-[#fda4af]">
                  Selected
                </span>
              )}
            </div>

            <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-[#e11d48] md:mb-6 md:text-2xl">
              {role}
            </h3>

            <p className="hidden min-h-[3.5rem] text-sm leading-relaxed text-[#d1d5db] md:mb-10 md:block">
              {getRoleDescription(role)}
            </p>
            <p className="text-sm leading-relaxed text-[#d1d5db] line-clamp-2 md:hidden">
              {getMobileRoleSummary(role)}
            </p>

            <div className={`mt-3 flex min-h-[36px] items-center justify-center rounded-xl border px-3 py-2 text-sm font-medium transition-colors md:mt-0 md:min-h-0 md:justify-start md:rounded-none md:border-0 md:px-0 md:py-0 ${
              selectedRole === role
                ? "border-[#e11d48]/40 bg-[#e11d48]/10 text-[#e11d48] md:bg-transparent"
                : "border-[#333] text-[#888] group-hover:border-[#444] group-hover:text-[#d1d5db] md:border-0"
            }`}>
              {selectedRole === role ? "✓ Selected Role" : "Choose role"}
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href={CATALOG_PATHS.home}
          className="text-[#888] hover:text-[#d1d5db] flex items-center gap-2 mx-auto transition-colors no-underline"
        >
          ← Back to Budget Path
        </Link>
      </div>
    </div>

    
  </div>
)}

{/* Tools Page - Step 2 with Spotlight + Green + Kit in Table */}
{step === 2 && (
  <div className="min-h-screen bg-[#0f0f0f] text-[#f5f5f5] relative overflow-hidden">
    {/* Film Grain */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.03)_0%,transparent_70%)] pointer-events-none" />

    <div className="max-w-5xl mx-auto px-4 py-8 relative z-10">
      {selectedRole && (
        <>
          <h2 className="text-2xl md:text-4xl font-bold mb-2">
            Tools for <span className="text-[#e11d48]">{selectedRole}</span>
          </h2>
          <p className="text-[#888] mb-4">
            Catalog matched to your role (mostly AI-first; gear &amp; retail where listed)
          </p>
          <CatalogFreshnessNotice className="mb-10 max-w-2xl" />
        </>
      )}

      {/* Spotlight - Keep Red Button */}
      {spotlightToolForRole && (
          <div className="mb-12 bg-gradient-to-br from-[#1a1a1a] to-[#111] border border-[#e11d48]/30 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-4 py-1 bg-[#e11d48] text-white text-xs font-medium rounded-full">SPOTLIGHT</div>
              <div className="text-[#e11d48] text-sm">
                {selectedRole
                  ? hasPartnerLink(spotlightToolForRole)
                    ? `Partner pick for ${selectedRole}`
                    : `Top pick for ${selectedRole}`
                  : "New in the catalog"}
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                <h3 className="text-3xl font-semibold mb-3">{spotlightToolForRole.name}</h3>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {hasPartnerLink(spotlightToolForRole) ? (
                    <PartnerBadge tool={spotlightToolForRole} />
                  ) : null}
                  <CatalogKindBadge tool={spotlightToolForRole} />
                  <span className="text-xs text-[#737373]">{spotlightToolForRole.category}</span>
                </div>
                <p className="text-[#d1d5db] mb-6">{getUseCaseText(spotlightToolForRole, 180)}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {spotlightToolForRole.roles.map((role: string, i: number) => (
                    <span key={i} className="text-xs bg-[#222] px-3 py-1 rounded-full">
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 min-w-[200px]">
                {/* Red Button in Spotlight - Kept as requested */}
                <button
                  onClick={() => addToMyKit(spotlightToolForRole)}
                  className={`min-h-[44px] w-full whitespace-nowrap px-5 py-2.5 md:min-h-0 md:w-auto ${addToKitSameAsBulkPhaseBtnClass}`}
                >
                  Add to Kit
                </button>
              </div>
            </div>
          </div>
      )}

      {/* Search */}
      <div className="sticky top-[calc(4.25rem+env(safe-area-inset-top))] z-30 mb-6 rounded-2xl border border-[#2a2a2a] bg-[#0f0f0f]/95 p-3 backdrop-blur-sm md:static md:mb-8 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none md:top-auto">
      <div className="relative mb-2">
        <Search className="absolute left-4 top-3.5 text-[#888]" size={20} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search tools by name, role, or workflow..."
          className="w-full bg-[#111] border border-[#333] rounded-2xl pl-12 pr-11 py-3.5 text-white placeholder-[#666] focus:outline-none focus:border-[#e11d48]"
        />
        {searchTerm.trim() && (
          <button
            type="button"
            aria-label="Clear search text"
            onClick={() => setSearchTerm("")}
            className="absolute right-3 top-2.5 rounded-lg p-1.5 text-[#888] transition-colors hover:text-[#e11d48]"
          >
            <X size={18} />
          </button>
        )}
      </div>
      <p className="text-xs text-[#888] md:text-sm">
        Showing <span className="font-medium text-white">{filteredTools.length}</span> recommended tools
      </p>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {filteredTools.length > 0 ? (
          filteredTools.map((tool: any) => (
            <div key={tool.rank} className="rounded-3xl border border-[#333] bg-[#111] p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#333] bg-[#1a1a1a] px-2.5 py-1 text-[11px] font-medium text-[#d1d5db]">
                  #{tool.rank}
                </span>
                <div className="flex flex-shrink-0 flex-wrap items-center justify-end gap-1.5">
                  <CatalogKindBadge tool={tool} />
                  <span className="rounded-full bg-[#1a1a1a] px-2.5 py-1 text-[11px] text-[#aaa]">
                    {tool.category}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={getToolHref(tool)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tool.name} website (opens in new tab)`}
                  className="block text-lg font-semibold text-white hover:text-[#e11d48]"
                >
                  {tool.name}
                </a>
                {hasAffiliateLink(tool) && <PartnerBadge tool={tool} compact />}
              </div>
              <div className="mt-2 text-sm font-medium text-emerald-400">{tool.price}</div>
              <p className="mt-2 text-sm leading-relaxed text-[#d1d5db] line-clamp-2">{getMobileSummary(tool)}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tool.roles.slice(0, 1).map((role: string, i: number) => (
                  <span key={i} className="rounded-full bg-[#222] px-2.5 py-0.5 text-xs text-[#bfbfbf]">
                    {role}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <Link
                  href={catalogToolPath(tool)}
                  className="flex-1 min-h-[44px] rounded-xl border border-[#e11d48]/40 bg-black px-3 py-2 text-center text-sm font-medium text-[#e11d48] transition-colors hover:bg-[#1a1a1a]"
                >
                  Details
                </Link>
                <button
                  type="button"
                  onClick={() => addToMyKit(tool)}
                  className={`flex-1 min-h-[44px] px-3 py-2 ${addToKitSameAsBulkPhaseBtnClass}`}
                >
                  Add to Kit
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-[#111] border border-[#333] rounded-3xl p-8 text-center text-[#888]">
            No tools found for "{searchTerm}".<br />
            Try a broader keyword like storyboard, VFX, voice, or budget.
          </div>
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-[#111] border border-[#333] rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[1120px] border-separate border-spacing-0">
          <thead>
            <tr className="border-b border-[#333]">
              <th className="text-left py-5 px-8 font-medium text-[#888]">Tool</th>
              <th className="text-left py-5 px-4 font-medium text-[#888]">Kind</th>
              <th className="text-left py-5 px-4 font-medium text-[#888]">Stage</th>
              <th className="text-left py-5 px-4 font-medium text-[#888]">Use Case</th>
              <th className="text-left py-5 px-4 font-medium text-[#888]">Price</th>
              <th className="text-left py-5 px-4 font-medium text-[#888]">Top Roles</th>
              <th className="sticky right-0 z-30 min-w-[13rem] bg-[#111] py-5 px-4 text-right text-sm font-medium text-[#888]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTools.length > 0 ? (
              filteredTools.map((tool: any) => (
                <tr
                  key={tool.rank}
                  className="group border-b border-[#333] transition-colors hover:bg-[#1a1a1a]"
                >
                  <td className="py-5 px-8 font-medium align-middle">
                    <div className="flex flex-wrap items-center gap-2">
                      <a 
                        href={getToolHref(tool)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label={`${tool.name} website (opens in new tab)`}
                        className="text-[#e11d48] hover:underline hover:text-red-400 transition-colors"
                      >
                        {tool.name}
                      </a>
                      {hasAffiliateLink(tool) && <PartnerBadge tool={tool} />}
                    </div>
                  </td>
                  <td className="py-5 px-4 align-middle">
                    <div className="flex items-center">
                      <CatalogKindBadge tool={tool} />
                    </div>
                  </td>
                  <td className="py-5 px-4 align-middle">
                    <span className="inline-flex px-3 py-1 bg-[#1a1a1a] text-xs rounded-full">{tool.category}</span>
                  </td>
                  <td className="py-5 px-4 align-middle text-[#d1d5db] text-sm">{getUseCaseText(tool, 150)}</td>
                  <td className="py-5 px-4 align-middle text-[#e11d48]">{tool.price}</td>
                  <td className="py-5 px-4 align-middle">
                    <div className="flex flex-wrap gap-1">
                      {tool.roles.slice(0, 2).map((role: string, i: number) => (
                        <span key={i} className="text-xs bg-[#222] px-2.5 py-0.5 rounded-full">
                          {role}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="sticky right-0 z-20 min-w-[13rem] bg-[#111] py-5 px-4 text-right align-middle transition-colors group-hover:bg-[#1a1a1a]">
                    <div className="flex flex-col items-end gap-2 sm:flex-row sm:justify-end sm:gap-4">
                      <Link
                        href={catalogToolPath(tool)}
                        className="shrink-0 text-[#e11d48] hover:underline text-sm font-medium"
                      >
                        Tool Details
                      </Link>

                      {/* Green + Kit - Consistent with All Tools page */}
                      <button 
                        type="button"
                        onClick={() => addToMyKit(tool)}
                        className={`shrink-0 whitespace-nowrap px-4 py-2.5 ${addToKitSameAsBulkPhaseBtnClass}`}
                      >
                        Add to Kit
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-20 text-center text-[#888]">
                  No tools found for "{searchTerm}".<br />
                  Try a broader keyword like storyboard, VFX, voice, or budget.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
      </div>

      <div className="flex justify-center gap-4 mt-10">
        <Button 
          variant="outline" 
          asChild
          className="border-[#444] text-[#d1d5db] hover:bg-[#222]"
        >
          <Link
            href={
              selectedBudget === "hollywood"
                ? catalogBudgetPathHref("feature")
                : selectedBudget === "indie"
                  ? catalogBudgetPathHref("micro")
                  : `${CATALOG_PATHS.home}?step=1`
            }
          >
            ← Back to Role Choice
          </Link>
        </Button>
        <Button onClick={handleStartOver} className="bg-[#e11d48] hover:bg-red-600">
          Restart
        </Button>
      </div>
    </div>
  </div>
)}
 {/* === STEP 3: ABOUT PAGE === */}
{step === 3 && <AboutPageContent variant="embedded" onNavigate={setStep} />}
{/* === STEP 4: WORKFLOWS === */}
{step === 4 && (
  <div className="min-h-screen bg-[#0f0f0f] text-[#f5f5f5] py-8 md:py-10 px-4 sm:px-6 relative overflow-x-clip">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.03)_0%,transparent_70%)] pointer-events-none" />

    <div ref={workflowKeyboardRootRef} className="max-w-5xl mx-auto relative z-10">
      <div className="text-center mb-8 md:mb-10">
        <h1 className="text-3xl md:text-6xl font-bold mb-4 tracking-tight">
          {WORKFLOWS_LABEL}
        </h1>
        <p className="text-[#d1d5db] max-w-2xl mx-auto">
          Practical phases with tool suggestions—mostly AI-first picks plus gear planning where relevant
        </p>
      </div>

      {/* Mobile: phase picker */}
      <div className="relative mx-auto mb-6 max-w-md md:hidden">
        <select
          aria-label="Select workflow phase"
          value={String(currentWorkflowStage)}
          onChange={(e) => {
            const index = Number.parseInt(e.target.value, 10);
            goWorkflowStage(index);
            router.push(catalogWorkflowsStageHref(index), { scroll: false });
          }}
          className={toolsFilterSelectClass}
        >
          {workflowStages.map((stage, index) => (
            <option key={stage.title} value={String(index)}>
              {stage.title}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#888]" aria-hidden>
          ▼
        </span>
      </div>

      {/* Desktop: phase tabs */}
      <div className="mb-8 md:mb-10 hidden md:block">
        <div className="flex justify-between items-center border-b border-[#222] pb-3 overflow-x-auto gap-2">
          {workflowStages.map((stage, index) => (
            <Link
              key={stage.title}
              href={catalogWorkflowsStageHref(index)}
              scroll={false}
              aria-current={currentWorkflowStage === index ? "page" : undefined}
              onClick={() => goWorkflowStage(index)}
              className={`flex-1 min-w-[120px] text-center pb-3 font-medium text-sm md:text-base no-underline transition-all relative
                ${
                  currentWorkflowStage === index
                    ? "text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#e11d48]"
                    : "text-[#888] hover:text-[#d1d5db]"
                }`}
            >
              {stage.title}
            </Link>
          ))}
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-6 lg:items-stretch">
        <div className="bg-[#111] border border-[#333] rounded-3xl p-5 sm:p-8 md:p-10 lg:self-start">
          <div className="mb-6 md:mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#e11d48] mb-2">
              {workflowStages[currentWorkflowStage].title}
            </h2>
            <p className="text-[#d1d5db] text-base md:text-lg">
              {workflowStages[currentWorkflowStage].description}
            </p>
            <p className="text-sm text-[#737373] mt-3">
              {workflowStages[currentWorkflowStage].steps.length} steps in this
              phase · Use the outline (desktop) or chips (mobile) to jump, or
              scroll through.
            </p>
            <div className="mt-4 flex flex-col sm:flex-row flex-wrap gap-3">
              <Link
                href={catalogToolsHref({
                  q:
                    directorySearchQueryForWorkflowStage(
                      workflowStages[currentWorkflowStage].title
                    ) || undefined,
                })}
                className="rounded-xl border border-[#333] bg-[#1a1a1a] px-4 py-2.5 text-left text-sm font-medium text-white no-underline hover:border-[#e11d48] transition-colors"
              >
                {directorySearchQueryForWorkflowStage(
                  workflowStages[currentWorkflowStage].title
                )
                  ? `Browse All Tools (${directorySearchQueryForWorkflowStage(workflowStages[currentWorkflowStage].title)} search)`
                  : "Browse full directory"}
              </Link>
              {workflowStages[currentWorkflowStage].steps.some(
                (s) => s.tools && s.tools.length > 0
              ) && (
                <button
                  type="button"
                  onClick={() =>
                    bulkAddWorkflowToolsToKit(
                      workflowStages[currentWorkflowStage].steps.flatMap(
                        (s) => s.tools || []
                      )
                    )
                  }
                  className={addToKitSameAsBulkPhaseBtnClass}
                >
                  Add all matches from this phase to My Kit
                </button>
              )}
            </div>
          </div>

          {/* Mobile: jump chips */}
          <div className="lg:hidden -mx-2 mb-6 border-y border-[#2a2a2a] bg-[#141414] px-2 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-[#737373] mb-2 px-1">
              On this page
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {workflowStages[currentWorkflowStage].steps.map((item, idx) => {
                const m = item.step.match(/^(\d+\.\d+)/);
                const chip = m ? m[1] : String(idx + 1);
                return (
                  <button
                    key={`m-${idx}`}
                    type="button"
                    title={item.step}
                    onClick={() =>
                      document
                        .getElementById(
                          `wf-step-${currentWorkflowStage}-${idx}`
                        )
                        ?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className="shrink-0 rounded-full border border-[#333] bg-[#111] px-3 py-1.5 text-xs font-medium text-[#d1d5db] hover:border-[#e11d48] transition-colors"
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-10 md:space-y-14">
            {workflowStages[currentWorkflowStage].steps.map((item, idx) => {
              const stepTotal =
                workflowStages[currentWorkflowStage].steps.length;
              return (
                <div
                  id={`wf-step-${currentWorkflowStage}-${idx}`}
                  key={idx}
                  className="scroll-mt-28 border-l-4 border-[#e11d48] pl-4 md:pl-8"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-6">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#737373] mb-1">
                        Step {idx + 1} of {stepTotal}
                      </p>
                      <h3 className="text-xl md:text-2xl font-semibold text-white">
                        {item.step}
                      </h3>
                    </div>
                    {item.tools && item.tools.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          bulkAddWorkflowToolsToKit(item.tools as number[])
                        }
                        className={`shrink-0 self-start ${addToKitSameAsBulkPhaseBtnClass}`}
                      >
                        Add step suggestions to My Kit
                      </button>
                    )}
                  </div>

                  <p className="text-[#d1d5db] mt-3 mb-6 leading-relaxed">
                    {item.description}
                  </p>

                  {item.proTip && (
                    <div className="mb-6 bg-[#1a1a1a] border-l-4 border-amber-400 p-5 rounded-2xl text-sm">
                      <p className="text-amber-300 leading-relaxed">
                        {item.proTip}
                      </p>
                    </div>
                  )}

                  {item.tools && item.tools.length > 0 && (
                    <div className="space-y-4">
                      {item.tools.map((catalogRank) => {
                        const tool = getToolByRank(catalogRank);
                        if (!tool) {
                          return (
                            <div
                              key={catalogRank}
                              className="rounded-2xl border border-dashed border-[#444] bg-[#1a1a1a] p-4 md:p-6"
                            >
                              <p className="font-medium text-white">
                                Unknown catalog rank #{catalogRank}
                              </p>
                              <p className="mt-1 text-sm text-[#888]">
                                This rank is not in the catalog — fix the workflow
                                data or restore the tool entry.
                              </p>
                              <Link
                                href={catalogToolsHref({ q: String(catalogRank) })}
                                className="mt-3 inline-block text-sm font-medium text-[#e11d48] hover:text-red-400 transition-colors"
                              >
                                Open All Tools
                              </Link>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={tool.name}
                            className="bg-[#1a1a1a] border border-[#333] rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2 gap-y-2 mb-3">
                                <span className="px-3 py-1 bg-[#e11d48]/10 text-[#e11d48] text-xs font-medium rounded-full">
                                  Suggested
                                </span>
                                <CatalogKindBadge tool={tool} />
                                <span className="px-2 py-0.5 rounded-md border border-[#333] text-[10px] font-medium uppercase tracking-wide text-[#a3a3a3]">
                                  {tool.category}
                                </span>
                                <span className="text-sm text-[#888]">
                                  {tool.price}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                <a
                                  href={getToolHref(tool)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`${tool.name} website (opens in new tab)`}
                                  className="text-lg md:text-xl font-medium hover:text-[#e11d48] transition-colors block"
                                >
                                  {tool.name}
                                </a>
                                {hasAffiliateLink(tool) && <PartnerBadge tool={tool} compact />}
                              </div>

                              <p className="text-[#d1d5db] text-sm leading-relaxed mt-2">
                                {getUseCaseText(tool, 160)}
                              </p>
                            </div>

                            <div className="flex flex-shrink-0 flex-col gap-2 items-stretch md:items-end md:min-w-[9rem]">
                              <button
                                type="button"
                                onClick={() => addToMyKit(tool)}
                                className={`w-full shrink-0 md:w-auto md:min-w-[9rem] ${addToKitSameAsBulkPhaseBtnClass}`}
                              >
                                Add to Kit
                              </button>
                              <Link
                                href={catalogToolPath(tool)}
                                className="rounded-xl px-4 py-2 text-center text-sm font-medium text-[#e11d48] hover:bg-[#e11d48]/10 transition-colors"
                              >
                                Tool details
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <aside className="hidden lg:block" aria-label="Section outline">
          <nav className="sticky top-[calc(5rem+env(safe-area-inset-top))] z-20 max-h-[min(36rem,calc(100vh-5.5rem-env(safe-area-inset-top)))] overflow-y-auto overscroll-contain rounded-2xl border border-[#333] bg-[#111] p-5 shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#a3a3a3] mb-3">
              On this page
            </p>
            <ul className="space-y-1.5">
              {workflowStages[currentWorkflowStage].steps.map((item, idx) => (
                <li key={`d-${idx}`}>
                  <button
                    type="button"
                    className="w-full rounded-lg px-2 py-2.5 text-left text-base leading-snug text-[#d1d5db] hover:bg-[#1a1a1a] hover:text-white transition-colors"
                    title={item.step}
                    onClick={() =>
                      document
                        .getElementById(`wf-step-${currentWorkflowStage}-${idx}`)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                  >
                    <span className="text-sm font-medium text-[#737373]">
                      {idx + 1}.
                    </span>{" "}
                    {item.step.replace(/^\d+\.\d+\s+/, "").length > 38
                      ? `${item.step.replace(/^\d+\.\d+\s+/, "").slice(0, 35)}…`
                      : item.step.replace(/^\d+\.\d+\s+/, "")}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      <p className="mt-6 hidden text-center text-xs text-[#666] md:block">
        Tip: when focus is anywhere in this workflow (except typing), use ← →
        to change phase.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-6 sm:gap-3">
        {currentWorkflowStage === 0 ? (
          <span className="flex-1 rounded-2xl border border-[#333] bg-[#111] px-4 py-3.5 text-center text-sm font-medium text-[#d1d5db] opacity-40">
            ← Previous Stage
          </span>
        ) : (
          <Link
            href={catalogWorkflowsStageHref(currentWorkflowStage - 1)}
            scroll={false}
            onClick={() => goWorkflowStage(currentWorkflowStage - 1)}
            className="flex-1 rounded-2xl border border-[#333] bg-[#111] px-4 py-3.5 text-center text-sm font-medium text-[#d1d5db] no-underline transition-colors hover:border-[#444] hover:bg-[#1a1a1a] hover:text-white focus:outline-none focus:border-[#e11d48]"
          >
            ← Previous Stage
          </Link>
        )}

        {currentWorkflowStage < workflowStages.length - 1 && (
          <Link
            href={catalogWorkflowsStageHref(currentWorkflowStage + 1)}
            scroll={false}
            onClick={() => goWorkflowStage(currentWorkflowStage + 1)}
            className="flex-1 rounded-2xl border border-[#e11d48]/60 bg-[#1a1a1a] px-4 py-3.5 text-center text-sm font-medium text-white no-underline transition-colors hover:border-[#e11d48] hover:bg-[#e11d48]/10 focus:outline-none focus:border-[#e11d48]"
          >
            Next Stage →
          </Link>
        )}

        {currentWorkflowStage === workflowStages.length - 1 && (
          <Link
            href={CATALOG_PATHS.budgetTemplates}
            className="flex-1 rounded-2xl border border-emerald-600/50 bg-emerald-950/20 px-4 py-3.5 text-center text-sm font-medium text-emerald-400 no-underline transition-colors hover:border-emerald-500 hover:bg-emerald-950/35 focus:outline-none focus:border-emerald-400"
          >
            Open {BUDGET_TEMPLATES_LABEL}
          </Link>
        )}
      </div>
    </div>
  </div>
)}
{/* === STEP 5: BUDGET TEMPLATES === */}
{step === 5 && (
  <div className="min-h-screen bg-[#0f0f0f] text-[#f5f5f5] py-10 md:py-12 px-4 sm:px-6 relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.03)_0%,transparent_70%)] pointer-events-none" />

    <div className="max-w-6xl mx-auto relative z-10">
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-3xl font-bold md:text-5xl">{BUDGET_TEMPLATES_LABEL}</h1>
        <p className="text-base text-[#d1d5db] md:text-xl">
          Monthly estimates from the current catalog prices
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-xs text-[#737373] md:text-sm">
          A line is counted only when the card states a monthly price. Free tiers, usage, and one-time purchases stay on the line and out of the monthly total. Download saves this list.
        </p>
      </div>

      {/* Currency Selector */}
      <div className="mb-10 flex justify-center">
        <div className="flex items-center gap-2 rounded-2xl border border-[#333] bg-[#111] px-3 py-2 sm:gap-3 sm:px-5 sm:py-3">
          <span className="shrink-0 text-sm text-[#888] sm:text-base">Currency:</span>
          <div className="relative min-w-[9.5rem] flex-1 sm:min-w-[11rem]">
            <select
              aria-label="Select currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className={toolsFilterSelectClass}
            >
              {CURRENCY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#888]" aria-hidden>
              ▼
            </span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">

        {/* MICRO BUDGET */}
        <div className="bg-[#111] border border-[#333] rounded-3xl p-5 sm:p-8">
          <div className="mb-6 flex items-start gap-3 border-b border-[#2a2a2a] pb-5">
            <div className="text-3xl leading-none">📱</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                {BUDGET_PATH_MICRO}
              </p>
              <h3 className="text-xl font-bold text-white md:text-2xl">{BUDGET_PATH_MICRO}</h3>
              <p className="mt-1 text-sm text-[#888]">
                Under ~$5,000 • Tool line items (AI, software &amp; gear)
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {microTools.map((tool, index) => {
              const qty = tool.qty || 1;
              const converted = Math.round((tool.monthly || 0) * qty * exchangeRate);

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#2a2a2a] bg-[#141414] p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-white">{tool.name}</div>
                      <div className="text-xs text-[#888]">{tool.category}</div>
                      {tool.price ? (
                        <div className="mt-1 text-xs leading-snug text-[#a3a3a3]">{tool.price}</div>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => setMicroTools(microTools.filter((_, i) => i !== index))}
                      className="shrink-0 rounded-lg border border-[#333] p-2 text-[#888] transition-colors hover:border-red-500/50 hover:text-red-400"
                      aria-label={`Remove ${tool.name}`}
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="mt-4 flex flex-col gap-3 border-t border-[#2a2a2a] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-[#888]">Qty</span>
                      <div className="flex items-center overflow-hidden rounded-xl border border-[#444] bg-[#1f1f1f]">
                        <button
                          type="button"
                          onClick={() => {
                            const newTools = [...microTools];
                            newTools[index].qty = Math.max(1, qty - 1);
                            setMicroTools(newTools);
                          }}
                          className="flex h-10 w-10 items-center justify-center text-lg hover:bg-[#2a2a2a]"
                        >
                          −
                        </button>
                        <span className="min-w-[2.5rem] border-x border-[#444] py-2 text-center text-sm font-semibold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const newTools = [...microTools];
                            newTools[index].qty = qty + 1;
                            setMicroTools(newTools);
                          }}
                          className="flex h-10 w-10 items-center justify-center text-lg hover:bg-[#2a2a2a]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-xs text-[#666]">Line total / mo</div>
                      <div className="text-lg font-semibold text-emerald-400">
                        {currencySymbol}
                        {converted}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Totals */}
          <div className="mt-10 pt-6 border-t border-[#333] space-y-4">
            <div className="flex justify-between text-lg">
              <span>Estimated total (tools)</span>
              <span className="font-medium text-emerald-400">
                {currencySymbol}{Math.round(microTotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#888]">Traditional estimate</span>
              <input 
                type="number" 
                value={microTraditional} 
                onChange={(e) => setMicroTraditional(Number(e.target.value) || 0)}
                className="bg-[#1a1a1a] border border-[#444] rounded-xl px-4 py-2 w-32 text-right font-medium"
              />
            </div>
            <div className="flex justify-between text-xl font-semibold text-emerald-400 pt-4 border-t border-[#333]">
              <span>You Save</span>
              <span>
                {currencySymbol}{Math.round(microTraditional - microTotal)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
            <button
              type="button"
              onClick={() =>
                setMicroTools(budgetLinesFromPreset(BUDGET_DEFAULT_MICRO_ROWS))
              }
              className="min-h-[44px] w-full shrink-0 rounded-2xl border border-[#444] px-5 py-3.5 text-sm font-medium hover:bg-[#222] sm:w-auto sm:py-3"
            >
              Reset to Default
            </button>
            <div className="w-full min-w-0 sm:flex-1">
              <BudgetSheetLinks
                variant="micro"
                tools={microTools}
                traditional={microTraditional}
              />
            </div>
          </div>
        </div>

        {/* INDIE FEATURE */}
        <div className="bg-[#111] border border-[#333] rounded-3xl p-5 sm:p-8">
          <div className="mb-6 flex items-start gap-3 border-b border-[#2a2a2a] pb-5">
            <div className="text-3xl leading-none">🎬</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                {BUDGET_PATH_FEATURE}
              </p>
              <h3 className="text-xl font-bold text-white md:text-2xl">{BUDGET_PATH_FEATURE}</h3>
              <p className="mt-1 text-sm text-[#888]">
                ~$5K – $30K • Tool line items (AI, software &amp; gear)
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {lowTools.map((tool, index) => {
              const qty = tool.qty || 1;
              const converted = Math.round((tool.monthly || 0) * qty * exchangeRate);

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#2a2a2a] bg-[#141414] p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-white">{tool.name}</div>
                      <div className="text-xs text-[#888]">{tool.category}</div>
                      {tool.price ? (
                        <div className="mt-1 text-xs leading-snug text-[#a3a3a3]">{tool.price}</div>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => setLowTools(lowTools.filter((_, i) => i !== index))}
                      className="shrink-0 rounded-lg border border-[#333] p-2 text-[#888] transition-colors hover:border-red-500/50 hover:text-red-400"
                      aria-label={`Remove ${tool.name}`}
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="mt-4 flex flex-col gap-3 border-t border-[#2a2a2a] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-[#888]">Qty</span>
                      <div className="flex items-center overflow-hidden rounded-xl border border-[#444] bg-[#1f1f1f]">
                        <button
                          type="button"
                          onClick={() => {
                            const newTools = [...lowTools];
                            newTools[index].qty = Math.max(1, qty - 1);
                            setLowTools(newTools);
                          }}
                          className="flex h-10 w-10 items-center justify-center text-lg hover:bg-[#2a2a2a]"
                        >
                          −
                        </button>
                        <span className="min-w-[2.5rem] border-x border-[#444] py-2 text-center text-sm font-semibold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const newTools = [...lowTools];
                            newTools[index].qty = qty + 1;
                            setLowTools(newTools);
                          }}
                          className="flex h-10 w-10 items-center justify-center text-lg hover:bg-[#2a2a2a]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-xs text-[#666]">Line total / mo</div>
                      <div className="text-lg font-semibold text-amber-300">
                        {currencySymbol}
                        {converted}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Totals */}
          <div className="mt-10 pt-6 border-t border-[#333] space-y-4">
            <div className="flex justify-between text-lg">
              <span>Estimated total (tools)</span>
              <span className="font-medium text-yellow-400">
                {currencySymbol}{Math.round(lowTotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#888]">Traditional estimate</span>
              <input 
                type="number" 
                value={lowTraditional} 
                onChange={(e) => setLowTraditional(Number(e.target.value) || 0)}
                className="bg-[#1a1a1a] border border-[#444] rounded-xl px-4 py-2 w-32 text-right font-medium"
              />
            </div>
            <div className="flex justify-between text-xl font-semibold text-yellow-400 pt-4 border-t border-[#333]">
              <span>You Save</span>
              <span>
                {currencySymbol}{Math.round(lowTraditional - lowTotal)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
            <button
              type="button"
              onClick={() =>
                setLowTools(budgetLinesFromPreset(BUDGET_DEFAULT_LOW_ROWS))
              }
              className="min-h-[44px] w-full shrink-0 rounded-2xl border border-[#444] px-5 py-3.5 text-sm font-medium hover:bg-[#222] sm:w-auto sm:py-3"
            >
              Reset to Default
            </button>
            <div className="w-full min-w-0 sm:flex-1">
              <BudgetSheetLinks
                variant="low"
                tools={lowTools}
                traditional={lowTraditional}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
{/* === STEP 6: PRO PAGE === */}
{step === 6 && <ProMarketingTeaser />}
{/* === STEP 7: MY KIT SUMMARY === */}
{step === 7 && (
  <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-[#0f0f0f] text-[#f5f5f5]">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.03)_0%,transparent_70%)]" />

    <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col px-0 sm:px-0">
      {myKit.length === 0 ? (
        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center gap-1 px-3 py-6 text-center md:py-8">
          <div className="mb-2 text-4xl md:mb-3 md:text-5xl" aria-hidden>
            🧰
          </div>
          <h1 className="mb-2 text-2xl font-semibold text-white md:text-3xl">
            Your Kit is Empty
          </h1>
          <p className="mb-4 w-full max-w-md text-pretty text-sm leading-relaxed text-[#888] sm:text-base">
            Use <span className="text-[#d1d5db]">All Tools</span> in the bar below, or open the
            directory here.
          </p>
          <Link
            href={CATALOG_PATHS.tools}
            className="text-sm font-medium text-[#d1d5db] underline decoration-[#444] decoration-2 underline-offset-[6px] transition-colors hover:text-white hover:decoration-[#e11d48]/50"
          >
            Browse Tools
          </Link>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-10 text-center md:mb-12">
        <h1 className="mb-3 text-3xl font-bold md:text-5xl">My Kit</h1>
        <p className="text-base text-[#d1d5db] md:text-xl">
          Your saved tools with a live monthly cost estimate
        </p>

        <div className="mt-4 text-lg font-medium text-emerald-400 md:text-2xl">
          Total estimated monthly cost: {currencySymbol}
          {Math.round(kitTotal)}
        </div>
      </div>

        <div className="mx-auto w-full max-w-3xl space-y-4">
          {myKit.map((tool, index) => (
            <div 
              key={index} 
              className="bg-[#111] border border-[#333] rounded-3xl p-6 flex flex-col md:flex-row gap-6 group"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <a 
                    href={getToolHref(tool)} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={`${tool.name} website (opens in new tab)`}
                    className="text-xl font-semibold hover:text-[#e11d48] transition-colors block"
                  >
                    {tool.name}
                  </a>
                  {hasAffiliateLink(tool) && <PartnerBadge tool={tool} compact />}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <CatalogKindBadge tool={tool} />
                  <span className="text-sm text-[#888]">{tool.category}</span>
                </div>
                <p className="text-[#d1d5db] text-sm mt-3 leading-relaxed">{getUseCaseText(tool, 180)}</p>
              </div>

              <div className="flex-shrink-0 flex flex-row md:flex-col items-center md:items-end justify-between gap-4">
                <div className="text-right">
                  <div className="text-emerald-400 font-medium">
                    {currencySymbol}{Math.round((tool.monthly || 0) * exchangeRate)}
                  </div>
                  <div className="text-xs text-[#888]">per month</div>
                </div>

                <button 
                  onClick={() => setMyKit(myKit.filter((_, i) => i !== index))}
                  className="text-red-500 hover:text-red-600 p-2 transition-colors"
                  title="Remove from My Kit"
                >
                  <X size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>

          {/* Desktop only — mobile matches empty kit: bottom bar + menu for navigation */}
          <div className="mt-10 hidden flex-col gap-3 md:mt-12 md:flex md:flex-row md:flex-wrap md:justify-center">
            <Link
              href={CATALOG_PATHS.workflows}
              className="flex-1 rounded-2xl border border-[#444] py-3.5 text-center text-sm font-medium no-underline transition-colors hover:bg-[#222] md:min-w-[200px]"
            >
              Back to {WORKFLOWS_LABEL}
            </Link>

            <Link
              href={CATALOG_PATHS.home}
              onClick={handleStartOver}
              className="flex-1 rounded-2xl border border-[#444] py-3.5 text-center text-sm font-medium no-underline transition-colors hover:bg-[#222] md:min-w-[200px]"
            >
              Restart
            </Link>
          </div>

          <p className="mt-6 hidden text-center text-sm md:block">
            <Link
              href={CATALOG_PATHS.budgetTemplates}
              className="text-[#d1d5db] underline decoration-[#444] decoration-2 underline-offset-4 transition-colors hover:text-white hover:decoration-[#e11d48]/60"
            >
              Open {BUDGET_TEMPLATES_LABEL}
            </Link>
          </p>
        </div>
      )}
    </div>
  </div>
)}
 </div> {/* closes flex-1 main content area */}

      </div> {/* closes flex-col wrapper */}

    {/* Improved Hamburger Menu (Step 8) - Mobile Only - Popup Style */}
{step === 8 && (
  <div
    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-6 xl:hidden"
    onClick={closeMobileMenu}
  >
    <div
      className="max-h-[85vh] w-full max-w-md overflow-auto rounded-3xl border border-[#333] bg-[#111]"
      onClick={(e) => e.stopPropagation()}
    >
      
      {/* Close Button */}
      <div className="flex justify-end p-6">
        <button 
          type="button"
          onClick={closeMobileMenu}
          className="text-3xl text-white hover:text-[#e11d48] transition-colors"
          aria-label="Close menu"
        >
          ✕
        </button>
      </div>

      {/* Menu Items */}
      <div className="px-8 pb-10 space-y-2 text-left">
        <Link
          href={CATALOG_PATHS.home}
          onClick={() => {
            closeMobileMenu();
            setStep(0);
          }}
          className={catalogMobileMenuLinkClass}
        >
          Home
        </Link>

        <Link href={`${CATALOG_PATHS.about}#how-it-works`} onClick={closeMobileMenu} className={catalogMobileMenuLinkClass}>
          How it works
        </Link>

        <Link href={CATALOG_PATHS.tools} onClick={closeMobileMenu} className={catalogMobileMenuLinkClass}>
          All Tools
        </Link>

        <Link href={CATALOG_PATHS.workflows} onClick={closeMobileMenu} className={catalogMobileMenuLinkClass}>
          {WORKFLOWS_LABEL}
        </Link>

        <Link href={CATALOG_PATHS.budgetTemplates} onClick={closeMobileMenu} className={catalogMobileMenuLinkClass}>
          {BUDGET_TEMPLATES_LABEL}
        </Link>

        <Link href={CATALOG_PATHS.kit} onClick={closeMobileMenu} className={catalogMobileMenuLinkClass}>
          My Kit
        </Link>

        <Link
          href="/pro"
          onClick={closeMobileMenu}
          className={catalogMobileMenuLinkClass}
        >
          {BRAND_NAME_PRO}
        </Link>

        <Link href={CATALOG_PATHS.about} onClick={closeMobileMenu} className={catalogMobileMenuLinkClass}>
          About
        </Link>
      </div>

    </div>
  </div>
)}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-1/2 top-20 z-[58] w-[min(92vw,24rem)] -translate-x-1/2 rounded-2xl border px-4 py-3 text-center text-sm shadow-lg ${
            toast.tone === "ok"
              ? "border-emerald-500/40 bg-[#111] text-emerald-300"
              : "border-amber-500/40 bg-[#111] text-amber-200"
          }`}
        >
          {toast.message}
        </div>
      )}

      {[2, 3, 5, 7, 9, 10].includes(step) && !selectedTool && (
        <div className="fixed inset-x-0 bottom-0 z-[45] border-t border-[#333] bg-[#0f0f0f]/95 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
          <div className="mx-auto flex max-w-lg gap-2">
            {step === 2 && (
              <>
                <Link
                  href={CATALOG_PATHS.kit}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-emerald-500/40 bg-[#111] text-sm font-medium text-white no-underline transition-colors hover:border-emerald-500/70 hover:bg-[#1a1a1a]"
                >
                  My Kit ({myKit.length})
                </Link>
                <Link
                  href={CATALOG_PATHS.tools}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#e11d48]/40 bg-[#111] text-sm font-medium text-[#f5f5f5] no-underline transition-colors hover:border-[#e11d48]/80 hover:bg-[#1a1a1a]"
                >
                  All Tools
                </Link>
              </>
            )}
            {step === 5 && (
              <>
                <Link
                  href={CATALOG_PATHS.kit}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#444] bg-[#111] text-sm font-medium text-white no-underline transition-colors hover:border-[#555] hover:bg-[#1a1a1a]"
                >
                  My Kit
                </Link>
                <Link
                  href={CATALOG_PATHS.tools}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#444] bg-[#111] text-sm font-medium text-white no-underline transition-colors hover:border-[#555] hover:bg-[#1a1a1a]"
                >
                  All Tools
                </Link>
              </>
            )}
            {step === 3 && (
              <>
                <Link
                  href={CATALOG_PATHS.home}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#444] bg-[#111] text-sm font-medium text-white no-underline transition-colors hover:border-[#555] hover:bg-[#1a1a1a]"
                >
                  Home
                </Link>
                <Link
                  href={CATALOG_PATHS.tools}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#e11d48]/40 bg-[#111] text-sm font-medium text-[#f5f5f5] no-underline transition-colors hover:border-[#e11d48]/80 hover:bg-[#1a1a1a]"
                >
                  All Tools
                </Link>
              </>
            )}
            {step === 10 && (
              <>
                <Link
                  href={CATALOG_PATHS.home}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#444] bg-[#111] text-sm font-medium text-white no-underline transition-colors hover:border-[#555] hover:bg-[#1a1a1a]"
                >
                  Home
                </Link>
                <Link
                  href={CATALOG_PATHS.tools}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#e11d48]/40 bg-[#111] text-sm font-medium text-[#f5f5f5] no-underline transition-colors hover:border-[#e11d48]/80 hover:bg-[#1a1a1a]"
                >
                  All Tools
                </Link>
              </>
            )}
            {step === 7 && (
              <>
                <Link
                  href={CATALOG_PATHS.budgetTemplates}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#444] bg-[#111] text-sm font-medium text-white no-underline transition-colors hover:border-[#555] hover:bg-[#1a1a1a]"
                >
                  Budget
                </Link>
                <Link
                  href={CATALOG_PATHS.tools}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#444] bg-[#111] text-sm font-medium text-white no-underline transition-colors hover:border-[#555] hover:bg-[#1a1a1a]"
                >
                  All Tools
                </Link>
              </>
            )}
            {step === 9 && (
              <>
                <Link
                  href={CATALOG_PATHS.kit}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#444] bg-[#111] text-sm font-medium text-white no-underline transition-colors hover:border-[#555] hover:bg-[#1a1a1a]"
                >
                  My Kit
                </Link>
                <Link
                  href={CATALOG_PATHS.budgetTemplates}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#444] bg-[#111] text-sm font-medium text-white no-underline transition-colors hover:border-[#555] hover:bg-[#1a1a1a]"
                >
                  Budget
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      {/* Tool Detail Modal */}
      {selectedTool && (
        <div 
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-2 md:items-center md:p-4"
          onClick={() => setSelectedTool(null)}
        >
          <div 
            ref={toolModalRef}
            className="max-h-[94vh] w-full max-w-2xl overflow-hidden rounded-t-3xl border border-[#333] bg-[#111] md:max-h-[90vh] md:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedTool.name} details`}
          >
            <div className="flex items-center justify-between border-b border-[#333] px-4 py-4 sm:px-8 sm:py-6">
              <div className="flex min-w-0 items-center gap-3 pr-3">
                {resolvePartnerLogoForTool(selectedTool) ? (
                  <Image
                    src={resolvePartnerLogoForTool(selectedTool)!}
                    alt=""
                    width={87}
                    height={16}
                    className="h-5 w-auto shrink-0 object-contain"
                    aria-hidden
                  />
                ) : null}
                <h2 className="text-xl font-semibold text-white sm:text-3xl">{selectedTool.name}</h2>
              </div>
              <button
                ref={toolModalCloseButtonRef}
                type="button"
                onClick={() => setSelectedTool(null)}
                className="rounded-lg p-1 text-[#888] transition-colors hover:text-white"
                aria-label="Close tool details"
              >
                <X size={28} />
              </button>
            </div>
            <div className="max-h-[calc(94vh-190px)] overflow-y-auto p-4 sm:max-h-[calc(90vh-220px)] sm:p-8">
              <p className="mb-4 text-base leading-relaxed text-[#d1d5db] sm:mb-6 sm:text-lg">
                {(selectedTool.helps || getUseCaseText(selectedTool))
                  .replace(/\s+/g, " ")
                  .trim()}
              </p>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                <CatalogKindBadge tool={selectedTool} />
                <p className="text-sm text-[#737373]">
                  {catalogKindSummary(getCatalogKind(selectedTool))}
                </p>
              </div>
              <div className="mb-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-[#333] bg-[#1a1a1a] px-3 py-2">
                  <p className="text-[11px] uppercase tracking-wide text-[#888]">Workflow stage</p>
                  <p className="mt-1 text-sm text-white">{selectedTool.category}</p>
                </div>
                <div className="rounded-xl border border-[#333] bg-[#1a1a1a] px-3 py-2">
                  <p className="text-[11px] uppercase tracking-wide text-[#888]">Budget Fit</p>
                  <p className="mt-1 text-sm text-white">{budgetFitLabel(selectedTool.budgetFit)}</p>
                </div>
                <div className="rounded-xl border border-[#333] bg-[#1a1a1a] px-3 py-2">
                  <p className="text-[11px] uppercase tracking-wide text-[#888]">Typical Price</p>
                  <p className="mt-1 text-sm text-white">{selectedTool.price}</p>
                </div>
                <div className="rounded-xl border border-[#333] bg-[#1a1a1a] px-3 py-2">
                  <p className="text-[11px] uppercase tracking-wide text-[#888]">Top Roles</p>
                  <p className="mt-1 text-sm text-white">{selectedTool.roles.slice(0, 2).join(" • ")}</p>
                </div>
              </div>
              {selectedTool.howToUse && selectedTool.howToUse.length > 0 && (
                <div className="mb-10">
                  <h4 className="mb-4 font-medium text-[#e11d48]">Quick setup steps</h4>
                  <div className="space-y-6">
                    {selectedTool.howToUse.map((step: string, index: number) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-sm font-medium text-[#e11d48]">
                          {index + 1}
                        </div>
                        <p className="text-[#d1d5db]">{cleanHowToStep(step)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {selectedTool.examplePrompt ? (
                <div className="mb-8 rounded-2xl border border-[#333] bg-[#1a1a1a] p-4 sm:p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="font-medium text-[#e11d48]">
                      {exampleBlockLabel(getCatalogKind(selectedTool))}
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const prompt = selectedTool.examplePrompt;
                        if (!prompt) return;
                        navigator.clipboard.writeText(prompt);
                        setToast({
                          message:
                            getCatalogKind(selectedTool) === "ai" ||
                            getCatalogKind(selectedTool) === "hub"
                              ? "Prompt copied"
                              : "Example copied",
                          tone: "ok",
                        });
                      }}
                      className="rounded-full bg-[#222] px-4 py-2 text-xs transition-colors hover:bg-[#e11d48] hover:text-white"
                    >
                      Copy
                    </button>
                  </div>
                  <p className="rounded-xl border-l-4 border-[#e11d48] bg-[#111] p-4 text-sm italic leading-relaxed text-[#d1d5db]">
                    “{selectedTool.examplePrompt}”
                  </p>
                </div>
              ) : null}
            </div>
            <div className="border-t border-[#333] px-4 py-3 sm:px-8 sm:py-5">
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => addToMyKit(selectedTool)}
                  className={`min-h-[44px] flex-1 px-4 py-2 sm:flex-none ${addToKitSameAsBulkPhaseBtnClass}`}
                >
                  Add to Kit
                </button>
                <a
                  href={getToolHref(selectedTool)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${selectedTool.name} website (opens in new tab)`}
                  className="block min-h-[44px] rounded-xl border border-[#e11d48]/40 bg-black px-4 py-2 text-center text-sm font-medium text-[#e11d48] transition-colors hover:bg-[#1a1a1a] hover:text-[#fb7185] sm:flex-1 sm:py-3 sm:text-base"
                >
                  {hasAffiliateLink(selectedTool)
                    ? "Open Partner Website →"
                    : "Open Tool Website →"}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
    
  );

}

export default CatalogApp;