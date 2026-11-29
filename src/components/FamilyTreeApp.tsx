"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Search, Users } from "lucide-react";
import type { FamilyBranch, FamilyMember } from "@/data/familyData";
import PolaroidCard from "./PolaroidCard";
import PostcardModal from "./PostcardModal";

interface FamilyTreeAppProps {
  title: string;
  branches: FamilyBranch[];
  members: FamilyMember[];
}

type ViewState =
  | { mode: "home" }
  | { mode: "search" }
  | { mode: "branch"; branchId: string };

const GENERATION_LABELS: Record<number, string> = {
  2: "Generation II",
  3: "Generation III · Children & Spouses",
  4: "Generation IV · Grandchildren & Spouses",
  5: "Generation V · Great-Grandchildren",
  6: "Generation VI",
  7: "Generation VII",
};

interface CoupleUnit {
  primary: FamilyMember;
  spouse?: FamilyMember;
}

interface SiblingCluster {
  parentLabel: string;
  units: CoupleUnit[];
}

export default function FamilyTreeApp({
  title,
  branches,
  members,
}: FamilyTreeAppProps) {
  const [view, setView] = useState<ViewState>({ mode: "home" });
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [branchFilter, setBranchFilter] = useState<string>("all");

  const memberMap = useMemo(() => {
    const map = new Map<string, FamilyMember>();
    for (const m of members) map.set(m.id, m);
    return map;
  }, [members]);

  const roots = useMemo(
    () => members.filter((m) => m.branchId === "root"),
    [members]
  );

  const activeBranch = useMemo(() => {
    if (view.mode !== "branch") return null;
    return branches.find((b) => b.id === view.branchId) ?? null;
  }, [view, branches]);

  // Group branch members by generation, then by parent cluster, with spouses paired together
  const branchGenerations = useMemo(() => {
    if (!activeBranch) return [];
    const branchMembers = members.filter((m) => m.branchId === activeBranch.id);
    const byGen = new Map<number, FamilyMember[]>();
    for (const m of branchMembers) {
      const list = byGen.get(m.generation) ?? [];
      list.push(m);
      byGen.set(m.generation, list);
    }

    return Array.from(byGen.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([gen, genMembers]) => {
        const seen = new Set<string>();
        const clustersMap = new Map<string, SiblingCluster>();

        for (const m of genMembers) {
          if (seen.has(m.id)) continue;

          // If this person is a spouse who has no parentIds in this branch,
          // their bloodline partner will pull them in. Only skip if partner is in same gen & not yet seen.
          const spouse = m.spouseId ? memberMap.get(m.spouseId) : undefined;
          const isBloodline = (m.parentIds?.length ?? 0) > 0 || m.id === activeBranch.headId;
          if (!isBloodline && spouse && spouse.generation === gen && !seen.has(spouse.id)) {
            continue;
          }

          seen.add(m.id);
          if (spouse && spouse.generation === gen) {
            seen.add(spouse.id);
          }

          const parentKey =
            gen === 2
              ? "__root__"
              : (m.parentIds ?? []).slice().sort().join("|") || "__other__";

          let cluster = clustersMap.get(parentKey);
          if (!cluster) {
            let parentLabel = "";
            if (gen > 2 && m.parentIds && m.parentIds.length > 0) {
              const pNames = m.parentIds
                .map((pid) => memberMap.get(pid)?.name)
                .filter(Boolean);
              if (pNames.length > 0) {
                parentLabel = `children of ${pNames.join(" & ")}`;
              }
            }
            cluster = { parentLabel, units: [] };
            clustersMap.set(parentKey, cluster);
          }

          cluster.units.push({
            primary: m,
            spouse: spouse && spouse.generation === gen ? spouse : undefined,
          });
        }

        return {
          gen,
          totalCount: genMembers.length,
          clusters: Array.from(clustersMap.values()),
        };
      });
  }, [activeBranch, members, memberMap]);

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return members.filter((m) => {
      if (branchFilter !== "all" && m.branchId !== branchFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.relationship.toLowerCase().includes(q) ||
        m.branchName.toLowerCase().includes(q) ||
        (m.note && m.note.toLowerCase().includes(q))
      );
    });
  }, [members, searchQuery, branchFilter]);

  useEffect(() => {
    if (!highlightedId) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(`member-${highlightedId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
    const clearTimer = setTimeout(() => setHighlightedId(null), 4000);
    return () => {
      clearTimeout(timer);
      clearTimeout(clearTimer);
    };
  }, [highlightedId, view]);

  const openBranch = (branchId: string, focusMemberId?: string) => {
    setSelectedMember(null);
    setView({ mode: "branch", branchId });
    if (focusMemberId) {
      setHighlightedId(focusMemberId);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="alleppey-backdrop" aria-hidden="true" />

      {/* Top Navigation: Strictly two options (home & search) */}
      <nav className="top-nav" aria-label="Primary navigation">
        <button
          type="button"
          className={`nav-pill ${view.mode === "home" || view.mode === "branch" ? "active" : ""}`}
          onClick={() => {
            setView({ mode: "home" });
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          home
        </button>
        <button
          type="button"
          className={`nav-pill ${view.mode === "search" ? "active" : ""}`}
          onClick={() => {
            setView({ mode: "search" });
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          search
        </button>
      </nav>

      <main className="page-shell">
        {view.mode === "home" && (
          <>
            <header className="hero">
              <p className="hero-eyebrow">The collective memories</p>
              <h1 className="hero-title">{title}</h1>
              <p className="hero-subtitle">
                Select one of the family members to open their branch.
              </p>
            </header>

            {/* Root Generation */}
            <section className="roots-section" aria-label="Family roots">
              <div className="section-header">
                <h2 className="section-title">The Roots</h2>
                
              </div>
              <div className="roots-stage">
                {roots[0] && (
                  <PolaroidCard
                    member={roots[0]}
                    index={0}
                    onSelect={setSelectedMember}
                  />
                )}
                <span className="roots-connector" aria-hidden="true">
                  &amp;
                </span>
                {roots[1] && (
                  <PolaroidCard
                    member={roots[1]}
                    index={1}
                    onSelect={setSelectedMember}
                  />
                )}
              </div>
            </section>

            {/* Six Main Branches */}
            <section aria-label="Family branches">
              <div className="section-header">
                <h2 className="section-title">Family Branches</h2>
                <span className="section-meta">
                  {branches.length} branches · {members.length} members
                </span>
              </div>

              <div className="branches-grid">
                {branches.map((branch) => {
                  const head = memberMap.get(branch.headId);
                  const spouse = memberMap.get(branch.spouseId);
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      className="branch-postcard"
                      onClick={() => openBranch(branch.id)}
                    >
                      <span className="branch-tape" aria-hidden="true" />
                      <div className="branch-top-row">
                        <div>
                          <h3 className="branch-name">{branch.title}</h3>
                        </div>
                        <span
                          className="postage-stamp"
                          style={{ color: branch.accent }}
                        >
                          {branch.stamp}
                        </span>
                      </div>

                      <div className="branch-mini-preview">
                        <span className="branch-couple-text">
                          {head?.name}
                          {spouse ? ` & ${spouse.name}` : ""}
                        </span>
                      </div>

                      <div className="branch-footer">
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem",
                          }}
                        >
                          <Users size={14} /> {branch.memberCount} family members
                        </span>
                        <span className="branch-open-cta">
                          open branch <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {view.mode === "branch" && activeBranch && (
          <section aria-label={`${activeBranch.title} branch`}>
            <div className="branch-header">
              <div className="branch-breadcrumb">
                <button
                  type="button"
                  className="nav-pill nav-pill-sm"
                  onClick={() => setView({ mode: "home" })}
                >
                  <ArrowLeft size={14} /> back to home
                </button>
                <span
                  className="postage-stamp"
                  style={{ color: activeBranch.accent }}
                >
                  {activeBranch.stamp}
                </span>
              </div>

              <div>
                <h1 className="hero-title" style={{ textAlign: "left", marginBottom: "0.25rem" }}>
                  {activeBranch.title}
                </h1>
                <p className="hero-subtitle" style={{ margin: 0, textAlign: "left" }}>
                  {activeBranch.memberCount} family members
                </p>
              </div>

              <div className="branch-switcher" aria-label="Switch branch">
                {branches.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    className={`nav-pill nav-pill-sm ${b.id === activeBranch.id ? "active" : ""}`}
                    onClick={() => openBranch(b.id)}
                  >
                    {b.title}
                  </button>
                ))}
              </div>
            </div>

            {branchGenerations.map(({ gen, totalCount, clusters }) => (
              <div key={gen} className="gen-block">
                <div className="gen-label">
                  <span>{GENERATION_LABELS[gen] ?? `Generation ${gen}`}</span>
                  <span style={{ color: "var(--ink-muted)", fontSize: "0.95rem" }}>
                    ({totalCount})
                  </span>
                </div>

                <div className="family-clusters">
                  {clusters.map((cluster, cIdx) => (
                    <div key={cIdx} className="sibling-cluster">
                      {cluster.parentLabel && (
                        <div className="cluster-parent-note">
                          {cluster.parentLabel}
                        </div>
                      )}
                      <div className="polaroid-grid">
                        {cluster.units.map((unit, uIdx) =>
                          unit.spouse ? (
                            <div key={unit.primary.id} className="couple-pair">
                              <PolaroidCard
                                member={unit.primary}
                                index={uIdx}
                                highlighted={highlightedId === unit.primary.id}
                                onSelect={setSelectedMember}
                              />
                              <span className="couple-amp" aria-hidden="true">
                                &amp;
                              </span>
                              <PolaroidCard
                                member={unit.spouse}
                                index={uIdx + 1}
                                highlighted={highlightedId === unit.spouse.id}
                                onSelect={setSelectedMember}
                              />
                            </div>
                          ) : (
                            <PolaroidCard
                              key={unit.primary.id}
                              member={unit.primary}
                              index={uIdx}
                              highlighted={highlightedId === unit.primary.id}
                              onSelect={setSelectedMember}
                            />
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {view.mode === "search" && (
          <section aria-label="Search family members">
            <header className="hero" style={{ paddingBottom: "1.5rem" }}>
              <h1 className="hero-title">The Archive</h1>
              <p className="hero-subtitle" style={{ maxWidth: "none" }}>
                Search by name, relationship, or branch across all {members.length}{" "}
                members of the Kalavoor family tree.
              </p>
            </header>

            <div className="find-panel">
              <div className="find-input-wrap">
                <Search size={17} className="find-icon" />
                <input
                  type="search"
                  className="find-input"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="filter-pills" role="group" aria-label="Filter by branch">
                <button
                  type="button"
                  className={`nav-pill nav-pill-sm ${branchFilter === "all" ? "active" : ""}`}
                  onClick={() => setBranchFilter("all")}
                >
                  all branches ({members.length})
                </button>
                {branches.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    className={`nav-pill nav-pill-sm ${branchFilter === b.id ? "active" : ""}`}
                    onClick={() => setBranchFilter(b.id)}
                  >
                    {b.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="section-header">
              <h2 className="section-title">Family Members</h2>
              <span className="section-meta">
                {filteredMembers.length}{" "}
                {filteredMembers.length === 1 ? "member" : "members"} shown
              </span>
            </div>

            {filteredMembers.length === 0 ? (
              <p style={{ color: "var(--ink-muted)", textAlign: "center", padding: "3rem 0" }}>
                No family members matched &ldquo;{searchQuery}&rdquo;. Try another name or clear the branch filter.
              </p>
            ) : (
              <div className="polaroid-grid search-grid">
                {filteredMembers.map((member, idx) => (
                  <PolaroidCard
                    key={member.id}
                    member={member}
                    index={idx}
                    onSelect={setSelectedMember}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <PostcardModal
        member={selectedMember}
        memberMap={memberMap}
        onClose={() => setSelectedMember(null)}
        onSelectMember={(m) => setSelectedMember(m)}
        onJumpToBranch={(branchId, memberId) => openBranch(branchId, memberId)}
      />
    </>
  );
}
