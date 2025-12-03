import { FC } from "react";
import ThemedHeading from "../common/typography/heading";
import { Box } from "@chakra-ui/react";
import ThemedText from "../common/typography/text";
import {
  BreadcrumbCurrentLink,
  BreadcrumbLink,
  BreadcrumbRoot,
} from "../breadcrumb";
import { BreadcrumbProps, PageHeaderProps } from "./page-header";

const PageHeader: FC<PageHeaderProps> = ({
  title,
  description,
  breadcrumbs,
}) => {
  return (
    <>
      <Box marginBottom="24px">
        <Box marginBottom="8px">
          {title && (
            <ThemedHeading marginBottom="8px" size={"2xl"}>
              {title}
            </ThemedHeading>
          )}
          {description && (
            <ThemedText color="secondary">{description}</ThemedText>
          )}
        </Box>
        {breadcrumbs && (
          <Box>
            <BreadcrumbRoot>
              {breadcrumbs.map((item: BreadcrumbProps, index: number) => {
                const isLast = index === breadcrumbs.length - 1;
                return isLast ? (
                  <BreadcrumbCurrentLink key={item.link || item.title}>
                    {item.title}
                  </BreadcrumbCurrentLink>
                ) : (
                  <BreadcrumbLink key={item.link} href={item.link}>
                    {item.title}
                  </BreadcrumbLink>
                );
              })}
            </BreadcrumbRoot>
          </Box>
        )}
      </Box>
    </>
  );
};

export default PageHeader;
