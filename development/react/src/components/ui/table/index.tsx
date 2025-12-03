import { FC } from "react";
import { Box, HStack, Table } from "@chakra-ui/react";
import {
  PaginationItems,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  PaginationRoot,
} from "../pagination";
import { PageChangeDetails } from "node_modules/@chakra-ui/react/dist/types/components/pagination/namespace";
import FlexContainer from "../layout/flex-container";
import ThemedText from "../common/typography/text";

interface TableDataFooter {
  totalCountTitle?: string;
}

interface TableHeaderItem {
  value: string;
  minWidth?: string | number;
}

export interface TableData {
  header: Array<string | TableHeaderItem>;
  footer?: TableDataFooter;
  total: number;
  data: Array<{ [key: string]: any }>;
}

interface ThemedTableProps {
  data: TableData;
  page: number;
  perPage?: number;
  isLoading?: boolean;
  usePagination?: boolean;
  textAlignEndOnLast?: boolean;
  interactive?: boolean;
  tableLayout?:
    | "auto"
    | "fixed"
    | "inherit"
    | "initial"
    | "revert"
    | "revert-layer"
    | "unset";
  onPageChange?: (details: PageChangeDetails) => void | undefined;
}

const ThemedTable: FC<ThemedTableProps> = ({
  data,
  page,
  perPage = 10,
  usePagination = false,
  textAlignEndOnLast = false,
  interactive = true,
  tableLayout = "auto",
  onPageChange,
}) => {
  return (
    <Box p="6px" border="1px solid" borderColor="border" borderRadius="8px">
      <Table.Root size="md" interactive={interactive} tableLayout={tableLayout}>
        <Table.Header>
          <Table.Row>
            {data.header.map((col, index) => {
              const isLast = index === data.header.length - 1;
              const textAlign = textAlignEndOnLast && isLast ? "end" : "start";

              if (typeof col === "string") {
                return (
                  <Table.ColumnHeader key={index} textAlign={textAlign}>
                    {col}
                  </Table.ColumnHeader>
                );
              }

              return (
                <Table.ColumnHeader
                  key={index}
                  textAlign={textAlign}
                  minWidth={col.minWidth}
                >
                  {col.value}
                </Table.ColumnHeader>
              );
            })}
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {data.data.map((row, rowIndex) => (
            <Table.Row key={rowIndex}>
              {Object.keys(row).map((key, colIndex) => (
                <Table.Cell
                  key={colIndex}
                  textAlign={
                    textAlignEndOnLast && colIndex === data.header.length - 1
                      ? "end"
                      : "start"
                  }
                  {...(textAlignEndOnLast && colIndex === data.header.length - 1
                    ? { display: "flex", justifyContent: "flex-end" }
                    : {})}
                >
                  {row[key]}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>

      {usePagination && (
        <FlexContainer
          p="8px 0"
          direction="row"
          justify={data?.footer?.totalCountTitle ? "space-between" : "flex-end"}
          align="center"
        >
          {data?.footer?.totalCountTitle && (
            <FlexContainer paddingLeft="12px" direction="row" gap={2}>
              <ThemedText fontWeight="bold" color="secondary">
                {data?.footer?.totalCountTitle}
              </ThemedText>
              <ThemedText fontWeight="bold" color="secondary">
                {data.total}
              </ThemedText>
            </FlexContainer>
          )}

          <PaginationRoot
            count={data.total}
            pageSize={perPage}
            page={page}
            variant={"subtle"}
            onPageChange={onPageChange}
          >
            <HStack wrap="wrap">
              <PaginationPrevTrigger />
              <PaginationItems />
              <PaginationNextTrigger />
            </HStack>
          </PaginationRoot>
        </FlexContainer>
      )}
    </Box>
  );
};

export default ThemedTable;
