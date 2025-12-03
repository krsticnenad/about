import { StackRoutes } from "../../types/stack-routes";
import TabsStack from "../../stacks/tab-stack";
import { STACK } from "../names";
import { SCREEN } from "../names";
import BottomSheetTestScreen from "../../../screens/BottomSheetTestScreen";

const mainStackRoutes: StackRoutes = {
  routes: [
    {
      name: STACK.TAB,
      component: TabsStack,
      options: {
        headerShown: false,
      },
    },
    {
      name: SCREEN.MAIN.BOTTOM_SHEET_TEST,
      component: BottomSheetTestScreen,
      options: {
        headerTitle: "Bottom Sheet Test",
      },
    },
  ],
};

export default mainStackRoutes;
