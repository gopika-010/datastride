import React, { useState, useEffect } from "react";
import { User } from "../types";
import { DETECTIVE_INVESTIGATION_CASES } from "../data/detectiveCasesData";
import { DetectiveInvestigationCase } from "../types/detective";
import DetectiveCaseLibrary from "./detective/DetectiveCaseLibrary";
import InvestigationWorkspace from "./detective/InvestigationWorkspace";

interface DetectiveLabProps {
  user: User;
  onNavigate?: (tab: 'dashboard' | 'workspace' | 'micro' | 'portfolio' | 'lessons') => void;
  onUserUpdate?: (user: User) => void;
  initialQuestionId?: string | null;
}

export default function DetectiveLab({ 
  user, 
  onUserUpdate,
  initialQuestionId 
}: DetectiveLabProps) {
  // Selected active case ID (null = library view)
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(initialQuestionId || null);

  // Solved cases array from localStorage
  const [solvedCaseIds, setSolvedCaseIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("detective_solved_case_ids");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // In-progress cases array
  const [inProgressCaseIds, setInProgressCaseIds] = useState<string[]>(() => {
    try {
      const ids: string[] = [];
      DETECTIVE_INVESTIGATION_CASES.forEach(c => {
        const stateKey = `detective_workspace_state_${c.id}`;
        const hasState = localStorage.getItem(stateKey);
        if (hasState) {
          try {
            const parsed = JSON.parse(hasState);
            if (!parsed.isSolved && parsed.myFindings && parsed.myFindings.length > 0) {
              ids.push(c.id);
            }
          } catch {
            // ignore
          }
        }
      });
      return ids;
    } catch {
      return [];
    }
  });

  // Save solved cases
  useEffect(() => {
    try {
      localStorage.setItem("detective_solved_case_ids", JSON.stringify(solvedCaseIds));
    } catch {
      // ignore
    }
  }, [solvedCaseIds]);

  // Handle case solved event
  const handleCaseSolved = (caseId: string, finalReasoning: string, score: number) => {
    if (!solvedCaseIds.includes(caseId)) {
      const updatedSolved = [...solvedCaseIds, caseId];
      setSolvedCaseIds(updatedSolved);
      
      // Update in-progress list
      setInProgressCaseIds(prev => prev.filter(id => id !== caseId));

      // Award XP to user
      if (onUserUpdate && user) {
        const xpEarned = Math.round((score / 100) * 100); // Up to 100 XP per business case
        const updatedUser: User = {
          ...user,
          xp: (user.xp || 0) + xpEarned
        };
        onUserUpdate(updatedUser);
      }
    }
  };

  // Find active case object
  const activeCase = DETECTIVE_INVESTIGATION_CASES.find(c => c.id === selectedCaseId);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {activeCase ? (
        <InvestigationWorkspace
          caseData={activeCase}
          onBackToLibrary={() => setSelectedCaseId(null)}
          onCaseSolved={handleCaseSolved}
        />
      ) : (
        <DetectiveCaseLibrary
          cases={DETECTIVE_INVESTIGATION_CASES}
          solvedCaseIds={solvedCaseIds}
          inProgressCaseIds={inProgressCaseIds}
          onSelectCase={(caseId) => setSelectedCaseId(caseId)}
        />
      )}
    </div>
  );
}
