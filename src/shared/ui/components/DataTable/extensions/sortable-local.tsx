import { orderBy } from "lodash";
import type { ComponentProps, ComponentType } from "react";
import { useMemo, useState } from "react";
import type { DataTableProps } from "..";
import { type SortConfig, withSorting } from "./sortable";

export const withLocalSorting = <T,>(
  TableComponent: ComponentType<DataTableProps<T>>,
) => {
  const TableWithSorting = withSorting<T>(TableComponent);

  return function DataTableLocalSort({
    data,
    ...props
  }: Omit<
    ComponentProps<typeof TableWithSorting>,
    "sortConfig" | "onSortConfigChange"
  >) {
    const [sortConfig, setSortConfig] = useState<SortConfig[]>([]);

    const sortedData = useMemo(
      () =>
        orderBy(
          data,
          sortConfig.map(({ field }) => field),
          sortConfig.map(({ order }) => order),
        ),
      [data, sortConfig],
    );

    return (
      <TableWithSorting
        {...props}
        sortConfig={sortConfig}
        onSortConfigChange={setSortConfig}
        data={sortedData}
      />
    );
  };
};
