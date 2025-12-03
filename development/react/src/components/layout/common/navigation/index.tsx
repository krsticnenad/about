import { Box } from "@chakra-ui/react";
import { FC } from "react";
import adminNavStyles from "./admin-nav.style";
import SimpleLink from "@/components/ui/common/link/simple";
import { useLocation } from "react-router-dom";
import { NavItem } from "@/interface/nav-item.d";
import { useTranslation } from "react-i18next";

const AdminNavigation: FC<{ links: NavItem }> = ({ links }) => {
  const location = useLocation();
  const { t } = useTranslation();

  return (
    <Box {...adminNavStyles.nav}>
      {links.map(({ URL, LABEL }, index) => (
        <SimpleLink
          key={index}
          isActive={location.pathname.split("/")?.[2] === URL.split("/")?.[2]}
          to={URL}
        >
          {t(`NAVIGATION:${LABEL}`)}
        </SimpleLink>
      ))}
    </Box>
  );
};

export default AdminNavigation;
