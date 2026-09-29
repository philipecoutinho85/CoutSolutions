import { cacPath, funnelPath, roiRoasPath, utmPath, insideSalesPath } from './catalog';

export type ToolRouteFlags = {
  calculator: boolean;
  funnel: boolean;
  roiRoas: boolean;
  utm: boolean;
  insideSales: boolean;
};

export function resolveToolRoute(pathname: string): ToolRouteFlags {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return {
    calculator: path === cacPath,
    funnel: path === funnelPath,
    roiRoas: path === roiRoasPath,
    utm: path === utmPath,
    insideSales: path === insideSalesPath,
  };
}
