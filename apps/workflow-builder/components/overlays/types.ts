import type { ComponentType, ReactNode } from "react";

/**
 * Button variant types matching shadcn/ui Button
 */
export type OverlayActionVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";

/**
 * Action button configuration for overlay footer
 */
export interface OverlayAction {
  disabled?: boolean;
  label: string;
  loading?: boolean;
  onClick: () => void;
  variant?: OverlayActionVariant;
}

/**
 * Configuration options when opening an overlay
 */
export interface OverlayOptions {
  /** Action buttons for the footer */
  actions?: OverlayAction[];
  /** Whether clicking the backdrop closes the overlay (default: true) */
  closeOnBackdropClick?: boolean;
  /** Whether pressing Escape closes the overlay (default: true) */
  closeOnEscape?: boolean;
  /** Description displayed below the title */
  description?: string;
  /** Callback when overlay is closed */
  onClose?: () => void;
  /** Dialog width preset */
  size?: "default" | "wide";
  /** Title displayed in the header */
  title?: string;
}

/**
 * Props passed to overlay components
 */
export type OverlayComponentProps<P = Record<string, unknown>> = P & {
  /** Unique identifier for this overlay instance */
  overlayId: string;
};

/**
 * A single item in the overlay stack
 */
export interface OverlayStackItem<P = Record<string, unknown>> {
  /** The component to render */
  component: ComponentType<OverlayComponentProps<P>>;
  /** Unique identifier for this overlay instance */
  id: string;
  /** Configuration options */
  options: OverlayOptions;
  /** Props to pass to the component */
  props: P;
}

/**
 * Parameters for opening an overlay
 */
export interface OpenOverlayParams<P = Record<string, unknown>> {
  component: ComponentType<OverlayComponentProps<P>>;
  options?: OverlayOptions;
  props?: P;
}

/**
 * The overlay context value exposed by useOverlay()
 */
export interface OverlayContextValue {
  /** Close a specific overlay by ID */
  close: (id: string) => void;
  /** Close all overlays */
  closeAll: () => void;
  /** Get the depth of the current overlay (0 = first, 1+ = pushed) */
  depth: number;
  /** Check if there are overlays in the stack */
  hasOverlays: boolean;
  /** Open a new overlay, replacing any existing stack */
  open: <P>(
    component: ComponentType<OverlayComponentProps<P>>,
    props?: P,
    options?: OverlayOptions
  ) => string;
  /** Pop the top overlay from the stack */
  pop: () => void;
  /** Push a new overlay onto the stack (shows back button) */
  push: <P>(
    component: ComponentType<OverlayComponentProps<P>>,
    props?: P,
    options?: OverlayOptions
  ) => string;
  /** Replace the current overlay with a new one */
  replace: <P>(
    component: ComponentType<OverlayComponentProps<P>>,
    props?: P,
    options?: OverlayOptions
  ) => string;
  /** Current stack of overlays */
  stack: OverlayStackItem[];
}

/**
 * Props for the base Overlay component
 */
export interface OverlayProps {
  /** Action buttons for the footer */
  actions?: OverlayAction[];
  /** Content to render inside the overlay */
  children?: ReactNode;
  /** Additional class name for the content container */
  className?: string;
  /** Description displayed below the title */
  description?: string;
  /** Title displayed in the header */
  title?: string;
}

/**
 * Props for OverlayHeader component
 */
export interface OverlayHeaderProps {
  /** Additional class name */
  className?: string;
  /** Description text */
  description?: string;
  /** Custom back button handler (defaults to pop) */
  onBack?: () => void;
  /** Custom close button handler (defaults to closeAll) */
  onClose?: () => void;
  /** Whether to show the back button */
  showBackButton?: boolean;
  /** Whether to show the close button */
  showCloseButton?: boolean;
  /** Title text */
  title?: string;
}

/**
 * Props for OverlayFooter component
 */
export interface OverlayFooterProps {
  /** Action buttons to render */
  actions?: OverlayAction[];
  /** Children to render (alternative to actions) */
  children?: ReactNode;
  /** Additional class name */
  className?: string;
}
