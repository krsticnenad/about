import { ButtonProps } from "@chakra-ui/react";
import { IconComponent } from "iconsax-react";
import { icons } from "@/components/ui/icons/icons.map";

export interface ThemedButtonProps extends ButtonProps {
  label: string;
  icon?: (typeof icons)[number]["name"];
  iconColor?: string;
  isWaiting?: boolean;
  waitingText?: string;
  visual?: "solid" | "outline";
  fullWidth?: boolean;
  customIcon?: IconComponent;
}
