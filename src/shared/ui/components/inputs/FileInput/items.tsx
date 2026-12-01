import { useFileInputContext } from "./context";
import { Fragment, type ReactNode } from "react";

export function Items<T>({
  children,
  keyProvider,
}: {
  children: (props: {
    item: T;
    disabled: boolean;
    deleteItem: () => void;
  }) => ReactNode;
  keyProvider: (item: T) => string;
}) {
  // Cast the context to use type T for items
  const { items, disabled = false, deleteItems } = useFileInputContext<T>();

  return (
    <>
      {(items as T[]).map((item, idx) => (
        <Fragment key={keyProvider(item)}>
          {children({
            item,
            disabled,
            deleteItem: () => deleteItems?.([idx]), // Safely handle undefined deleteItems
          })}
        </Fragment>
      ))}
    </>
  );
}
