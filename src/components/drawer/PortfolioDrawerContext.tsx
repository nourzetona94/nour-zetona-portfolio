"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import type { ProjectSlug } from "@/content/projects";

interface PortfolioDrawerContextValue {
  activeProjectSlug: ProjectSlug | null;
  isConnectOpen: boolean;
  openProject: (slug: ProjectSlug) => void;
  closeProject: () => void;
  openConnect: () => void;
  closeConnect: () => void;
  closeAllDrawers: () => void;
}

const PortfolioDrawerContext =
  createContext<PortfolioDrawerContextValue | null>(null);

interface PortfolioDrawerProviderProps {
  children: ReactNode;
}

export function PortfolioDrawerProvider({
  children,
}: PortfolioDrawerProviderProps) {
  const [activeProjectSlug, setActiveProjectSlug] =
    useState<ProjectSlug | null>(null);
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  const { pause, resume } = useSmoothScroll();

  const isAnyDrawerOpen = activeProjectSlug !== null || isConnectOpen;

  useEffect(() => {
    if (!isAnyDrawerOpen) {
      return;
    }

    pause();
    return () => {
      resume();
    };
  }, [isAnyDrawerOpen, pause, resume]);

  useEffect(() => {
    if (!isAnyDrawerOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveProjectSlug(null);
        setIsConnectOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAnyDrawerOpen]);

  const openProject = useCallback((slug: ProjectSlug) => {
    setIsConnectOpen(false);
    setActiveProjectSlug(slug);
  }, []);

  const closeProject = useCallback(() => {
    setActiveProjectSlug(null);
  }, []);

  const openConnect = useCallback(() => {
    setActiveProjectSlug(null);
    setIsConnectOpen(true);
  }, []);

  const closeConnect = useCallback(() => {
    setIsConnectOpen(false);
  }, []);

  const closeAllDrawers = useCallback(() => {
    setActiveProjectSlug(null);
    setIsConnectOpen(false);
  }, []);

  const value = useMemo<PortfolioDrawerContextValue>(
    () => ({
      activeProjectSlug,
      isConnectOpen,
      openProject,
      closeProject,
      openConnect,
      closeConnect,
      closeAllDrawers,
    }),
    [
      activeProjectSlug,
      isConnectOpen,
      openProject,
      closeProject,
      openConnect,
      closeConnect,
      closeAllDrawers,
    ]
  );

  return (
    <PortfolioDrawerContext.Provider value={value}>
      {children}
    </PortfolioDrawerContext.Provider>
  );
}

export function usePortfolioDrawer(): PortfolioDrawerContextValue {
  const context = useContext(PortfolioDrawerContext);
  if (!context) {
    throw new Error(
      "usePortfolioDrawer must be used within a PortfolioDrawerProvider"
    );
  }
  return context;
}
