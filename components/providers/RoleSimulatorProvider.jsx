'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USERS, USER_ROLES, ROLE_PERMISSIONS } from '@/lib/types';
import { toast } from 'sonner';

const RoleSimulatorContext = createContext({
  activeRole: USER_ROLES.OWNER,
  currentUser: MOCK_USERS[0],
  permissions: ROLE_PERMISSIONS.owner,
  setRole: () => {},
  simulateFailure: false,
  setSimulateFailure: () => {},
  toggleSimulateFailure: () => {},
});

export function RoleSimulatorProvider({ children }) {
  const [activeRole, setActiveRole] = useState(USER_ROLES.OWNER);
  const [simulateFailure, setSimulateFailure] = useState(false);

  useEffect(() => {
    const savedRole = localStorage.getItem('simulated_role');
    if (savedRole && Object.values(USER_ROLES).includes(savedRole)) {
      setActiveRole(savedRole);
    }
    const savedFail = localStorage.getItem('simulated_force_fail');
    if (savedFail === 'true') {
      setSimulateFailure(true);
    }
  }, []);

  const handleSetRole = (role) => {
    setActiveRole(role);
    localStorage.setItem('simulated_role', role);
    toast.info(`Simulating user role: ${role.toUpperCase()}`);
  };

  const handleToggleFailure = () => {
    setSimulateFailure((prev) => {
      const next = !prev;
      localStorage.setItem('simulated_force_fail', next ? 'true' : 'false');
      if (next) {
        toast.warning('Simulated API Failure enabled (mutations will reject to test optimistic rollback)');
      } else {
        toast.success('Simulated API Failure disabled');
      }
      return next;
    });
  };

  const currentUser = MOCK_USERS.find((u) => u.role === activeRole) || MOCK_USERS[0];
  const permissions = ROLE_PERMISSIONS[activeRole] || ROLE_PERMISSIONS.viewer;

  return (
    <RoleSimulatorContext.Provider
      value={{
        activeRole,
        currentUser,
        permissions,
        setRole: handleSetRole,
        simulateFailure,
        setSimulateFailure,
        toggleSimulateFailure: handleToggleFailure,
      }}
    >
      {children}
    </RoleSimulatorContext.Provider>
  );
}

export function useRoleSimulator() {
  return useContext(RoleSimulatorContext);
}
