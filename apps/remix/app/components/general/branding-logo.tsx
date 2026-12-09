import type { SVGAttributes } from 'react';

export type LogoProps = SVGAttributes<SVGSVGElement>;

/**
 * Wingman Sign lockup: the Wingman Project mark and the product name.
 * The mark is a raster image, the name is live text in the brand face.
 */
export const BrandingLogo = ({ ...props }: LogoProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1700 320" role="img" aria-label="Wingman Sign" {...props}>
      <image href="/static/wingman-mark.png" x="0" y="0" width="350" height="320" />
      <text
        x="418"
        y="226"
        fill="currentColor"
        fontFamily="'Space Grotesk', 'Archivo', sans-serif"
        fontSize="190"
        fontWeight="500"
        letterSpacing="-5"
      >
        Wingman Sign
      </text>
    </svg>
  );
};
