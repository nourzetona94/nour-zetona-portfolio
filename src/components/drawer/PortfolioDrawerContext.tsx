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

export type ConnectDrawerTab = "contact" | "guestbook";

interface PortfolioDrawerContextValue {
  activeProjectSlug: ProjectSlug | null;
  activeConnectTab: ConnectDrawerTab | null;
  openProject: (slug: ProjectSlug) => void;
  closeProject: () => void;
  openConnect: (tab: ConnectDrawerTab) => void;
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
  const [activeConnectTab, setActiveConnectTab] =
    useState<ConnectDrawerTab | null>(null);

  const { pause, resume } = useSmoothScroll();

  const isAnyDrawerOpen =
    activeProjectSlug !== null || activeConnectTab !== null;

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
        setActiveConnectTab(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAnyDrawerOpen]);

  const openProject = useCallback((slug: ProjectSlug) => {
    setActiveConnectTab(null);
    setActiveProjectSlug(slug);
  }, []);

  const closeProject = useCallback(() => {
    setActiveProjectSlug(null);
  }, []);

  const openConnect = useCallback((tab: ConnectDrawerTab) => {
    setActiveProjectSlug(null);
    setActiveConnectTab(tab);
  }, []);

  const closeConnect = useCallback(() => {
    setActiveConnectTab(null);
  }, []);

  const closeAllDrawers = useCallback(() => {
    setActiveProjectSlug(null);
    setActiveConnectTab(null);
  }, []);

  const value = useMemo<PortfolioDrawerContextValue>(
    () => ({
      activeProjectSlug,
      activeConnectTab,
      openProject,
      closeProject,
      openConnect,
      closeConnect,
      closeAllDrawers,
    }),
    [
      activeProjectSlug,
      activeConnectTab,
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
