import { FC } from "react";
import { Box } from "@chakra-ui/react";
import { dialogStyles } from "./dialog.style";
import { useAppDispatch } from "@/store";
import {
  toggleAuthDialog,
  toggleForgotPasswordDialog,
  toggleRegisterDialog,
} from "@/slices/auth";
import ThemedText from "../common/typography/text";
import {
  DialogBackdrop,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "../dialog";
import FlexContainer from "../layout/flex-container";

const ThemedDialog: FC = ({
  isDialogOpen = false,
  title,
  description,
  children,
  footer,
  size = "xs",
  backgroundColor = "white",
  borderedContent = true,
  titleAlign = "center",
  displayBackdrop = true,
  headerMb = 24,
  ...rest
}) => {
  const dispatch = useAppDispatch();

  const handleCloseOnChange = (open: boolean) => {
    if (open) {
      dispatch(toggleAuthDialog(false));
      dispatch(toggleRegisterDialog(false));
      dispatch(toggleForgotPasswordDialog(false));
    }
  };

  return (
    <DialogRoot
      size={size}
      open={isDialogOpen}
      closeOnInteractOutside
      onOpenChange={handleCloseOnChange}
      {...rest}
    >
      {displayBackdrop && <DialogBackdrop />}
      <DialogContent {...dialogStyles.content}>
        <Box
          {...(borderedContent ? dialogStyles.contentWrapper : {})}
          bg={backgroundColor}
        >
          {(title || description) && (
            <DialogHeader marginBottom={`${headerMb}px`}>
              <FlexContainer w="100%" align="center" justify="center">
                {title && (
                  <DialogTitle textAlign={titleAlign}>{title}</DialogTitle>
                )}
                {description && (
                  <ThemedText
                    marginTop={"8px"}
                    color="secondary"
                    textAlign="center"
                  >
                    {description}
                  </ThemedText>
                )}
              </FlexContainer>
            </DialogHeader>
          )}

          {children && <DialogBody minHeight="100%">{children}</DialogBody>}
        </Box>
        {footer && (
          <DialogFooter {...dialogStyles.footer}>{footer}</DialogFooter>
        )}
      </DialogContent>
    </DialogRoot>
  );
};

export default ThemedDialog;
