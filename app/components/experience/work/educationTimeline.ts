import * as THREE from "three";

import { EDUCATION_ENTRIES } from "@/app/content";
import type { EducationEntry, EducationStatus, WorkTimelinePoint } from "@types";

const STATUS_BADGE_MAP: Record<EducationStatus, string> = {
  completed: "COMPLETED",
  attending_preparing: "PREPARING",
  future_aspiration: "ASPIRING",
};

interface TimelineLayoutSlot {
  point: THREE.Vector3;
  position: "left" | "right";
}

const TIMELINE_LAYOUT_SLOTS: TimelineLayoutSlot[] = [
  { point: new THREE.Vector3(0, 0, 0), position: "right" },
  { point: new THREE.Vector3(-3, -2, -6), position: "left" },
  { point: new THREE.Vector3(0.5, 0.5, -12), position: "right" },
];

function formatEducationSubtitle(entry: EducationEntry): string {
  if (entry.status === "completed") {
    const details = [
      entry.location,
      [entry.qualification, entry.level].filter(Boolean).join(", "),
      entry.result ? `Result: ${entry.result}` : undefined,
    ].filter(Boolean);
    return details.join(" · ");
  }

  if (entry.status === "future_aspiration") {
    const base = entry.description ?? "Aspiring student";
    return `${base} · Future aspiration (not enrolled)`;
  }

  return entry.description ?? "";
}

export const EDUCATION_TIMELINE: WorkTimelinePoint[] = EDUCATION_ENTRIES.map(
  (entry, index) => {
    const fallbackSlot = TIMELINE_LAYOUT_SLOTS[TIMELINE_LAYOUT_SLOTS.length - 1];
    const slot = TIMELINE_LAYOUT_SLOTS[index] ?? {
      point: new THREE.Vector3(
        fallbackSlot.point.x,
        fallbackSlot.point.y,
        fallbackSlot.point.z - (index - TIMELINE_LAYOUT_SLOTS.length + 1) * 4,
      ),
      position: index % 2 === 0 ? "right" : "left",
    };

    return {
      point: slot.point,
      year: STATUS_BADGE_MAP[entry.status],
      title: entry.institution,
      subtitle: formatEducationSubtitle(entry),
      position: slot.position,
    };
  },
);
