import type { SVGAttributes } from 'react';

export type LogoProps = SVGAttributes<SVGSVGElement>;

/** The Wingman Project mark, used where only an icon fits. */
export const BrandingLogoIcon = ({ ...props }: LogoProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 320" role="img" aria-label="Wingman Sign" {...props}>
      <image href="/static/wingman-mark.png" x="0" y="0" width="350" height="320" />
    </svg>
  );
};
