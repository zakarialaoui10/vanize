import { UIElement } from 'ziko/ui'
export function vanize(Component, props){
    return Component instanceof UIElement
            ? Component.element
            : Component(props).element 
}