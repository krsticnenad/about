import { NavItem } from "@/interface/nav-item";

export const MASTER_ROUTE_PREFIX: string = "master";

export const MASTER_ROUTES: NavItem = [
  { URL: `/${MASTER_ROUTE_PREFIX}/info`, LABEL: "INFO_TABLE" },
  { URL: `/${MASTER_ROUTE_PREFIX}/management`, LABEL: "MANAGEMENT" },
  { URL: `/${MASTER_ROUTE_PREFIX}/help`, LABEL: "HELP" },
];
