export const ADMINISTRATION_ROUTE_PREFIX: string = "administration";

export const ADMINISTRATION_ROUTES = [
  { URL: `/${ADMINISTRATION_ROUTE_PREFIX}/info`, LABEL: "INFO_TABLE" },
  {
    URL: `/${ADMINISTRATION_ROUTE_PREFIX}/management/analytics`,
    LABEL: "MANAGEMENT",
  },
  { URL: `/${ADMINISTRATION_ROUTE_PREFIX}/e-table`, LABEL: "E_TABLE" },
  {
    URL: `/${ADMINISTRATION_ROUTE_PREFIX}/overview/system-management`,
    LABEL: "OVERVIEW",
  },
];
