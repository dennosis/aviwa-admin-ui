import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import type { DataTableProps } from "..";

export enum SortOrderEnum {
  ASC = "asc",
  DESC = "desc",
}

export interface SortConfig {
  field: string;
  order: SortOrderEnum;
}

interface DataTableSortProps<T> {
  /** Os campos que podem ser ordenados. */
  orderableFields: (keyof T)[];
  /** Configurações de ordenação. */
  sortConfig: SortConfig[];
  /** Chamado quando a configuração de ordenação é alterada. */
  onSortConfigChange: (config: SortConfig[]) => void;
}

function nextSortConfig(config: SortConfig[], field: string): SortConfig[] {
  const current = config.find((item) => item.field === field);
  if (!current) return [...config, { field, order: SortOrderEnum.ASC }];
  if (current.order === SortOrderEnum.ASC) {
    return config.map((item) =>
      item.field === field ? { ...item, order: SortOrderEnum.DESC } : item,
    );
  }
  return config.filter((item) => item.field !== field);
}

export const withSorting = <T,>(
  TableComponent: ComponentType<DataTableProps<T>>,
) =>
  function DataTableSort({
    orderableFields,
    sortConfig,
    onSortConfigChange,
    renderHeaderColumn,
    ...props
  }: DataTableSortProps<T> & DataTableProps<T>) {
    return (
      <TableComponent
        {...props}
        renderHeaderColumn={({ field, children }) => {
          const content = renderHeaderColumn
            ? renderHeaderColumn({ field, children })
            : children;

          if (
            typeof field !== "string" ||
            !orderableFields.includes(field as keyof T)
          ) {
            return content;
          }

          const index = sortConfig.findIndex((item) => item.field === field);
          return (
            <SortableHeader
              order={sortConfig[index]?.order}
              position={
                sortConfig.length > 1 && index >= 0 ? index + 1 : undefined
              }
              onClick={() =>
                onSortConfigChange(nextSortConfig(sortConfig, field))
              }
            >
              {content}
            </SortableHeader>
          );
        }}
      />
    );
  };

interface SortableHeaderProps {
  order?: SortOrderEnum;
  /** Posição na ordenação múltipla; omitido quando há apenas um critério. */
  position?: number;
  onClick: () => void;
  children: ReactNode;
}

function SortableHeader({
  order,
  position,
  onClick,
  children,
}: SortableHeaderProps) {
  const Icon = !order
    ? ChevronsUpDown
    : order === SortOrderEnum.ASC
      ? ChevronUp
      : ChevronDown;
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex cursor-pointer items-center gap-1 text-inherit"
    >
      {children}
      <Icon aria-hidden className="size-4 opacity-80" />
      {position !== undefined && (
        <span className="bg-input-muted text-input-bg grid size-4 place-items-center rounded-full text-[10px]">
          {position}
        </span>
      )}
    </button>
  );
}
