'use client';

import React from 'react';
import { useRoleSimulator } from '../providers/RoleSimulatorProvider';
import { USER_ROLES } from '@/lib/types';
import { ShieldCheck, Bug, RefreshCw, Info } from 'lucide-react';

export function SimulationBar() {
  const {
    activeRole,
    setRole,
    currentUser,
    simulateFailure,
    toggleSimulateFailure,
  } = useRoleSimulator();

  return (
    <aside aria-label="Interactive Demo Toolbar" className="bg-slate-900 text-slate-200 text-xs border-b border-slate-800 px-4 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Role Switcher */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 font-semibold text-slate-400">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            Simulate Role:
          </span>
          <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
            {Object.values(USER_ROLES).map((role) => {
              const isActive = activeRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setRole(role)}
                  className={`px-2.5 py-1 rounded-md font-medium capitalize transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
          <span className="text-slate-400 hidden sm:inline ml-1">
            (Current: <strong className="text-slate-200">{currentUser.name}</strong>)
          </span>
        </div>

        {/* Right: Optimistic Rollback Test Switch & Demo Helpers */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleSimulateFailure}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-medium border transition-colors ${
              simulateFailure
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
            }`}
            title="When enabled, status changes & mutations will intentionally reject with 403 Forbidden to demonstrate optimistic update rollback"
          >
            <Bug className={`w-3.5 h-3.5 ${simulateFailure ? 'text-rose-400 animate-pulse' : ''}`} />
            <span>Simulate API Failure (Test Rollback)</span>
            <span
              className={`w-2 h-2 rounded-full ${
                simulateFailure ? 'bg-rose-400 animate-ping' : 'bg-slate-600'
              }`}
            />
          </button>
        </div>
      </div>
    </aside>
  );
}
