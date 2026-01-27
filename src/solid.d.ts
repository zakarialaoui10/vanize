import { JSX } from "solid-js";

export declare function vanize<P = {}>(
  Component: ((props: P) => JSX.Element) | JSX.Element,
  props?: P
): HTMLElement | null;
