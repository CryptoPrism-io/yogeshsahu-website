import AboutWindow from "@/components/windows/AboutWindow";
import CapabilityGraphWindow from "@/components/windows/CapabilityGraphWindow";
import EngageWindow from "@/components/windows/EngageWindow";
import ExperienceWindow from "@/components/windows/ExperienceWindow";
import ResourcesWindow from "@/components/windows/ResourcesWindow";
import TerminalWindow from "@/components/windows/TerminalWindow";
import { type WindowConfig } from "@/hooks/useWindowManager";
import { BookOpen, Briefcase, GitBranch, Handshake, Terminal, User } from "lucide-react";
import type { ReactNode } from "react";

// Order here is the dock order. Hire first: it is the main call to action.
export const WINDOW_CONFIGS: WindowConfig[] = [
  { id: "contact", title: "Work with me", icon: "contact", defaultPosition: { x: 180, y: 68 }, defaultSize: { width: 900, height: 640 } },
  { id: "experience", title: "Experience", icon: "experience", defaultPosition: { x: 220, y: 72 }, defaultSize: { width: 820, height: 620 } },
  { id: "about", title: "About", icon: "about", defaultPosition: { x: 200, y: 70 }, defaultSize: { width: 820, height: 620 } },
  { id: "capability-graph", title: "Capabilities", icon: "capability-graph", defaultPosition: { x: 140, y: 66 }, defaultSize: { width: 980, height: 640 } },
  { id: "terminal", title: "Terminal", icon: "terminal", defaultPosition: { x: 260, y: 80 }, defaultSize: { width: 740, height: 520 } },
  { id: "resources", title: "Resources", icon: "resources", defaultPosition: { x: 120, y: 64 }, defaultSize: { width: 1020, height: 640 } },
];

export const ICON_MAP: Record<string, ReactNode> = {
  resources: <BookOpen size={18} strokeWidth={1.5} />,
  "capability-graph": <GitBranch size={18} strokeWidth={1.5} />,
  contact: <Handshake size={18} strokeWidth={1.5} />,
  experience: <Briefcase size={18} strokeWidth={1.5} />,
  terminal: <Terminal size={18} strokeWidth={1.5} />,
  about: <User size={18} strokeWidth={1.5} />,
};

export const WINDOW_CONTENT: Record<string, (onOpen: (id: string) => void) => ReactNode> = {
  resources: () => <ResourcesWindow />,
  "capability-graph": (onOpen) => <CapabilityGraphWindow onOpen={onOpen} />,
  contact: () => <EngageWindow />,
  terminal: (onOpen) => <TerminalWindow onOpen={onOpen} />,
  about: () => <AboutWindow />,
  experience: () => <ExperienceWindow />,
};
