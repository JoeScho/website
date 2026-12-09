'use client';

import { createContext, useContext, useState } from 'react';

const SkillFilterContext = createContext({ skill: null, setSkill: () => {} });

export function SkillFilterProvider({ children }) {
  const [skill, setSkill] = useState(null);
  return (
    <SkillFilterContext.Provider value={{ skill, setSkill }}>
      {children}
    </SkillFilterContext.Provider>
  );
}

export const useSkillFilter = () => useContext(SkillFilterContext);
