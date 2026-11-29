"use client";

import React, { useEffect } from "react";
import { X, ArrowUpRight } from "lucide-react";
import type { FamilyMember } from "@/data/familyData";
import { getInitials } from "./PolaroidCard";

interface PostcardModalProps {
  member: FamilyMember | null;
  memberMap: Map<string, FamilyMember>;
  onClose: () => void;
  onSelectMember: (member: FamilyMember) => void;
  onJumpToBranch: (branchId: string, memberId: string) => void;
}

const GEN_NAMES: Record<number, string> = {
  1: "1st Generation · Roots",
  2: "Generation II",
  3: "Generation III",
  4: "Generation IV",
  5: "Generation V",
};

export default function PostcardModal({
  member,
  memberMap,
  onClose,
  onSelectMember,
  onJumpToBranch,
}: PostcardModalProps) {
  useEffect(() => {
    if (!member) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [member, onClose]);

  if (!member) return null;

  const spouse = member.spouseId ? memberMap.get(member.spouseId) : undefined;
  const parents = (member.parentIds ?? [])
    .map((id) => memberMap.get(id))
    .filter((m): m is FamilyMember => Boolean(m));
  const children = (member.childrenIds ?? [])
    .map((id) => memberMap.get(id))
    .filter((m): m is FamilyMember => Boolean(m));

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} postcard`}
    >
      <div className="postcard-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close postcard"
        >
          <X size={16} />
        </button>

        {/* Left: Vertical Rectangular Photo Frame */}
        <div className="modal-polaroid-wrap">
          <div className="modal-photo-frame">
            {member.photoUrl ? (
              <img
                src={member.photoUrl}
                alt={member.name}
                className="polaroid-img"
              />
            ) : (
              <div className="polaroid-placeholder">
                <span className="polaroid-initials" style={{ fontSize: "3.25rem" }}>
                  {getInitials(member.name)}
                </span>
                <span className="polaroid-placeholder-tag">photo pending</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Postcard Details */}
        <div className="modal-details">
          <div className="modal-stamp-row">
            <span className="postage-stamp" style={{ color: "#6d8b9c" }}>
              {GEN_NAMES[member.generation] ?? `Generation ${member.generation}`}
            </span>
            {member.branchId !== "root" && (
              <button
                type="button"
                className="nav-pill nav-pill-sm"
                onClick={() => onJumpToBranch(member.branchId, member.id)}
              >
                open branch <ArrowUpRight size={13} />
              </button>
            )}
          </div>

          <div>
            <h2 className="modal-name">{member.name}</h2>
            <p className="modal-rel-line">{member.relationship}</p>
          </div>

          {spouse && (
            <div className="modal-rel-group">
              <span className="modal-rel-label">Spouse</span>
              <div className="modal-rel-pills">
                <button
                  type="button"
                  className="nav-pill nav-pill-sm"
                  onClick={() => onSelectMember(spouse)}
                >
                  {spouse.name}
                </button>
              </div>
            </div>
          )}

          {parents.length > 0 && (
            <div className="modal-rel-group">
              <span className="modal-rel-label">Parents</span>
              <div className="modal-rel-pills">
                {parents.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="nav-pill nav-pill-sm"
                    onClick={() => onSelectMember(p)}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {children.length > 0 && (
            <div className="modal-rel-group">
              <span className="modal-rel-label">
                Children ({children.length})
              </span>
              <div className="modal-rel-pills">
                {children.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="nav-pill nav-pill-sm"
                    onClick={() => onSelectMember(c)}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          )}


        </div>
      </div>
    </div>
  );
}
