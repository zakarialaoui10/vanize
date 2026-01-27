import { ReactElement, FunctionComponent, ComponentClass } from "react";

export declare function vanize(
    Component: ReactElement | FunctionComponent<any> | ComponentClass<any>,
    props?: Record<string, any>
): HTMLElement;