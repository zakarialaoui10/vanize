import type { ComponentType, JSX } from 'preact';
export declare function vanize<P = {}>(
  Component: ComponentType<P> | JSX.Element,
  props?: P
): HTMLElement | HTMLElement[];