"use client";

import { useSyncExternalStore } from "react";
import { ATTR, SHIPPED, attributes, type DesignKey } from "./config";

export const DESIGN_EVENT = "design-change";
const shipped = attributes(SHIPPED);

const subscribe = (notify: () => void) => {
  window.addEventListener(DESIGN_EVENT, notify);
  return () => window.removeEventListener(DESIGN_EVENT, notify);
};

/** The active option for a key, for the few behaviours CSS cannot express. */
export function useDesign(key: DesignKey) {
  const attr = ATTR[key];
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.getAttribute(attr) ?? shipped[attr],
    () => shipped[attr],
  );
}
