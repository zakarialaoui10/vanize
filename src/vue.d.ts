import { Component, VNode } from "vue";

export declare function vanize<P = {}>(
  Component: Component | ((props: P) => VNode),
  props?: P
): HTMLElement | HTMLElement[];
