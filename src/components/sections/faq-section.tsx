"use client";

import * as React from "react";
import {
  faqCategories,
  faqItems,
  searchFaqItems,
  type FaqCategoryId,
  type FaqItem,
} from "@/config/faq";
import { KnowledgeOrbPanel } from "@/components/faq/knowledge-orb-panel";
import { KnowledgeExplorer } from "@/components/faq/knowledge-explorer";
import { KnowledgeConversionCard } from "@/components/faq/knowledge-conversion-card";

interface FaqSectionProps {
  onSelectService?: (service: string) => void;
}

export function FaqSection({ onSelectService }: FaqSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [inView, setInView] = React.useState(false);
  const [activeCategoryId, setActiveCategoryId] =
    React.useState<FaqCategoryId>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(faqItems[0].id);
  const [orbPulseKey, setOrbPulseKey] = React.useState(0);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const matches = React.useMemo(
    () => searchFaqItems(query, activeCategoryId),
    [query, activeCategoryId]
  );

  const selectedItem = React.useMemo(() => {
    const found = matches.find((entry) => entry.item.id === selectedId);
    if (found) return found.item;
    return matches[0]?.item ?? null;
  }, [matches, selectedId]);

  const activeCategoryMeta = React.useMemo(() => {
    const targetCategoryId =
      activeCategoryId !== "all"
        ? activeCategoryId
        : selectedItem?.categoryId ?? "all";
    return (
      faqCategories.find((cat) => cat.id === targetCategoryId) ??
      faqCategories[0]
    );
  }, [activeCategoryId, selectedItem]);

  const handleCategoryChange = (nextCategory: FaqCategoryId) => {
    setActiveCategoryId(nextCategory);
    const nextMatches = searchFaqItems(query, nextCategory);
    if (nextMatches[0]) {
      setSelectedId(nextMatches[0].item.id);
    }
    setOrbPulseKey((prev) => prev + 1);
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    const nextMatches = searchFaqItems(nextQuery, activeCategoryId);
    if (nextMatches[0]) {
      setSelectedId(nextMatches[0].item.id);
    }
  };

  const handleSelectItem = (item: FaqItem) => {
    if (
      activeCategoryId !== "all" &&
      item.categoryId !== activeCategoryId
    ) {
      setActiveCategoryId("all");
    }
    setSelectedId(item.id);
    setOrbPulseKey((prev) => prev + 1);
  };

  const scrollToContact = (service?: string) => {
    if (service && onSelectService) {
      onSelectService(service);
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => {
        document.getElementById("fullName")?.focus();
      }, 450);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0A0B12] py-20 sm:py-28"
    >
      {/* Subtle architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12)_0%,rgba(99,102,241,0.05)_48%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Asymmetric Desktop Split (~35% Left Orb Panel / ~65% Right Knowledge Explorer) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(320px,35%)_minmax(0,1fr)] lg:gap-12">
          <KnowledgeOrbPanel
            activeCategory={activeCategoryMeta}
            selectedQuestionLabel={
              selectedItem
                ? `Q${selectedItem.index}`
                : activeCategoryMeta.shortLabel
            }
            orbPulseKey={orbPulseKey}
            inView={inView}
            onBookCall={() => scrollToContact(selectedItem?.ctaService)}
          />

          <KnowledgeExplorer
            query={query}
            onQueryChange={handleQueryChange}
            activeCategoryId={activeCategoryId}
            onCategoryChange={handleCategoryChange}
            matches={matches}
            selectedItem={selectedItem}
            onSelectItem={handleSelectItem}
            onConsult={(service) => scrollToContact(service)}
          />
        </div>

        {/* Final Conversion Card */}
        <KnowledgeConversionCard
          onDiscussProject={() => scrollToContact(selectedItem?.ctaService)}
        />
      </div>
    </section>
  );
}
