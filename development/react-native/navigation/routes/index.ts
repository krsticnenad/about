import tabsRoutes from "./stack-routes/tabs";
import authRoutes from "./stack-routes/auth";
import appRoutes from "./stack-routes/app";
import mainStackRoutes from "./stack-routes/main";

const routes = {
  app: appRoutes.routes,
  auth: authRoutes.routes,
  tabs: tabsRoutes.routes,
  main: mainStackRoutes.routes,
};

export default routes;
