import React from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "donation-calculator": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >;
    }
  }
}