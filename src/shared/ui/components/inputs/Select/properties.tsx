import {
  type ComponentPropsWithoutRef,
  type PropsWithChildren,
  createContext,
  useContext,
  useMemo,
} from "react";
import type ReactSelect from "react-select";

type ReactSelectProps = ComponentPropsWithoutRef<typeof ReactSelect>;

const PropertiesContext = createContext<Partial<ReactSelectProps>>({});

export function useSelectProperties() {
  return useContext(PropertiesContext);
}

export function SelectProperties({
  children,
  ...properties
}: PropsWithChildren<Partial<ReactSelectProps>>) {
  const parentProperties = useSelectProperties();

  const mergedProperties = useMemo(() => {
    const definedEntries = Object.entries(properties).filter(
      ([, value]) => value !== undefined,
    );
    return {
      ...parentProperties,
      ...Object.fromEntries(definedEntries),
    };
  }, [parentProperties, properties]);

  return (
    <PropertiesContext.Provider value={mergedProperties}>
      {children}
    </PropertiesContext.Provider>
  );
}
