import type { DetailedHTMLProps, HTMLAttributes } from "react";

type H = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "fig-button": H & {
        variant?: string;
        icon?: boolean;
        type?: string;
      };
      "fig-field": H & { direction?: string; label?: string };
      "fig-input-text": H & { placeholder?: string; multiline?: boolean };
      "fig-slider": H & {
        min?: string;
        max?: string;
        value?: string;
        text?: string;
        units?: string;
      };
      "fig-switch": H;
    }
  }
}
