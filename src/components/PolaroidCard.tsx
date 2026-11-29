"use client";

import React from "react";
import type { FamilyMember } from "@/data/familyData";

interface PolaroidCardProps {
  member: FamilyMember;
  index?: number;
  highlighted?: boolean;
  hideRelationship?: boolean;
  onSelect: (member: FamilyMember) => void;
}

export function getInitials(name: string): string {
  const parts = name
    .replace(/[^a-zA-Z\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function PolaroidCard({
  member,
  index = 0,
  highlighted = false,
  hideRelationship = false,
  onSelect,
}: PolaroidCardProps) {
  const tiltClass =
    index % 3 === 0 ? "tilt-left" : index % 3 === 1 ? "tilt-right" : "tilt-soft";

  return (
    <button
      type="button"
      id={`member-${member.id}`}
      className={`polaroid ${tiltClass} ${highlighted ? "highlighted" : ""}`}
      onClick={() => onSelect(member)}
      aria-label={`View ${member.name} — ${member.relationship}`}
    >
      <span className="polaroid-tape" aria-hidden="true" />
      <div className="polaroid-frame">
        {member.photoUrl ? (
          <img
            src={member.photoUrl}
            alt={member.name}
            className="polaroid-img"
            loading="lazy"
          />
        ) : (
          <div className="polaroid-placeholder">
            <span className="polaroid-initials">{getInitials(member.name)}</span>
            <span className="polaroid-placeholder-tag">photo pending</span>
          </div>
        )}
      </div>
      <div className="polaroid-caption">
        <div className="polaroid-name">{member.name}</div>
        {!hideRelationship && (
          <div className="polaroid-rel">{member.relationship}</div>
        )}
      </div>
    </button>
  );
}
