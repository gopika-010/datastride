import React from "react";
import DetectiveLab from "./DetectiveLab";
import { DETECTIVE_CASES, DetectiveCase, DifficultyLevel } from "../data/detectiveCases";
import { User } from "../types";

export { DETECTIVE_CASES };
export type { DetectiveCase, DifficultyLevel };

interface MobileMicroSessionProps {
  user: User;
  onNavigate: (tab: 'dashboard' | 'workspace' | 'micro' | 'portfolio' | 'lessons') => void;
  onUserUpdate?: (user: User) => void;
  forcedConceptId?: string | null;
  clearForcedConceptId?: () => void;
}

export default function MobileMicroSession(props: MobileMicroSessionProps) {
  return <DetectiveLab user={props.user} onNavigate={props.onNavigate} onUserUpdate={props.onUserUpdate} />;
}
