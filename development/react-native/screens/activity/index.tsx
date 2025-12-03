import IconButton from "../../components/ui/icon-button";
import ScreenSurface from "../../components/layout/surface";
import { ThemedView } from "../../components/layout/view";
import React, { FC } from "react";
import { useSharedValue } from "react-native-reanimated";
import { useTranslation } from "react-i18next";
import { ICON } from "../../assets/icons";
import { SCREEN, STACK } from "../../navigation/routes/names";
import User3 from "../../assets/images/placeholders/user-avatar-3.jpg";
import Avatar from "../../components/ui/avatar";
import Navigate from "../../components/navigate";

const ActivityHomeScreen: FC = ({}) => {
  const { t } = useTranslation();
  const scrollY = useSharedValue(0);
  const headerProps = {
    title: t("screens.activities.title", { ns: "titles" }),
    description: t("screens.activities.description", { ns: "titles" }),
    leftSide: [
      <Navigate navigateTo={STACK.USER_PROFILE}>
        <Avatar size="sm" image={User3} />
      </Navigate>,
    ],
    rightSide: [
      <IconButton
        navigateTo={SCREEN.ACTIVITIES.HISTORY}
        variant="ghost"
        size="sm"
        name={ICON.HISTORY.OUTLINE}
      />,
      <IconButton
        navigateTo={SCREEN.ACTIVITIES.FILTER}
        variant="ghost"
        size="sm"
        name={ICON.FILTER.OUTLINE}
      />,
    ],
    scrollY,
  };

  return (
    <ScreenSurface headerProps={headerProps} height="device">
      <ThemedView></ThemedView>
    </ScreenSurface>
  );
};

export default ActivityHomeScreen;
