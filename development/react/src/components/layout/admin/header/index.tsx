import FlexContainer from "@/components/ui/layout/flex-container";
import { Box } from "@chakra-ui/react";
import { FC, useState } from "react";
import LogoOriginal from "@/assets/logo-original.svg";
import headerStyles from "./header.style";
import AdminNavigation from "../../common/navigation";
import {
  MenuContent,
  MenuItem,
  MenuItemGroup,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu";
import { useLocation } from "react-router-dom";
import ThemedButton from "@/components/ui/common/button";
import { NAV_ROUTES } from "@/routes";
import { useAppDispatch } from "@/store";
import { logout } from "@/slices/auth";
import ThemedIconButton from "@/components/ui/common/icon-button";
import { User } from "iconsax-react";
import LanguageSwitch from "@/components/ui/language-switch";
import { useTranslation } from "react-i18next";

const AdminHeader: FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const currentPath = location.pathname;

  const [selectedRole] = useState<string>(
    currentPath.includes("administration")
      ? "administrator"
      : currentPath.includes("vendor")
      ? "vendor"
      : currentPath.includes("master")
      ? "master"
      : ""
  );

  const roleNavRoutes: Record<string, any> = {
    administrator: NAV_ROUTES.ADMINISTRATION,
    master: NAV_ROUTES.MASTER,
    vendor: NAV_ROUTES.VENDOR,
  };

  const handleLogout = () => dispatch(logout());

  return (
    <>
      <Box {...headerStyles.nav}>
        <FlexContainer direction="row" justify="space-between" align="center">
          <FlexContainer direction="row" gap="16px" align="center">
            <img src={LogoOriginal} alt="Description" />
          </FlexContainer>
          <FlexContainer direction="row" gap="24px">
            <MenuRoot>
              <LanguageSwitch />
              <MenuTrigger asChild>
                <ThemedIconButton
                  _hover={{ bg: "primary.fg" }}
                  _focus={{ bg: "primary.fg" }}
                  _active={{ bg: "primary.fg", border: "none" }}
                  variant="plain"
                >
                  <User size="32" color="#FBB900" />
                </ThemedIconButton>
              </MenuTrigger>
              <MenuContent>
                <MenuItemGroup>
                  <MenuItem value="administrator">
                    <ThemedButton
                      variant="plain"
                      fullWidth
                      onClick={handleLogout}
                      label={t("ACTION:LOGOUT")}
                    />
                  </MenuItem>
                </MenuItemGroup>
              </MenuContent>
            </MenuRoot>
          </FlexContainer>
        </FlexContainer>
      </Box>
      <AdminNavigation links={roleNavRoutes[selectedRole] || []} />
    </>
  );
};

export default AdminHeader;
