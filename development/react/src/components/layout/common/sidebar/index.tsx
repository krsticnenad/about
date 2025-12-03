import { FC } from "react";
import { useLocation } from "react-router-dom";
import ThemedLink from "@/components/ui/common/link/chakra";
import SimpleLink from "@/components/ui/common/link/simple";
import FlexContainer from "@/components/ui/layout/flex-container";
import { SidebarProps } from "@/interface/sidebar.d";

const Sidebar: FC<SidebarProps> = ({ items }) => {
  const location = useLocation();

  const isSelected = (path: string): boolean => {
    return path.split("/")?.[3] === location.pathname.split("/")?.[3];
  };

  return (
    <>
      <FlexContainer gap="8px" marginTop={"80px"}>
        {items.map(({ label, path, icon, onClick }) => (
          <ThemedLink
            key={label}
            w={"100%"}
            variant={`sidebar-item${isSelected(path) ? "-active" : ""}`}
            asChild
          >
            <SimpleLink
              to={onClick ? "" : path}
              onClick={onClick ? onClick : undefined}
              style={{ fontSize: "14px" }}
            >
              <FlexContainer direction="row" gap="12px">
                {icon} {label}
              </FlexContainer>
            </SimpleLink>
          </ThemedLink>
        ))}
      </FlexContainer>
    </>
  );
};

export default Sidebar;
