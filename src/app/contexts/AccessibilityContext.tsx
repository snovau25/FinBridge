import React, { createContext, useContext, useState } from "react";

interface AccessibilityContextType {
  fontSize: "normal" | "large" | "xlarge";
  highContrast: boolean;
  voiceEnabled: boolean;
  setFontSize: (size: "normal" | "large" | "xlarge") => void;
  setHighContrast: (enabled: boolean) => void;
  setVoiceEnabled: (enabled: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSize] = useState<"normal" | "large" | "xlarge">("normal");
  const [highContrast, setHighContrast] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  return (
    <AccessibilityContext.Provider
      value={{
        fontSize,
        highContrast,
        voiceEnabled,
        setFontSize,
        setHighContrast,
        setVoiceEnabled,
      }}
    >
      <div
        className={`${fontSize === "large" ? "text-lg" : fontSize === "xlarge" ? "text-xl" : ""} ${
          highContrast ? "high-contrast" : ""
        }`}
      >
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error("useAccessibility must be used within AccessibilityProvider");
  }
  return context;
}
