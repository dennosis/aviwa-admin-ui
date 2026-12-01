import { Form } from "@/shared/form/components/Form";
import { FormResetButton } from "@/shared/form/components/FormResetButton";
import { FormSubmitButton } from "@/shared/form/components/FormSubmitButton";
import { Accordion } from "@/shared/ui/components/Accordion";
import { ButtonRow } from "@/shared/ui/components/ButtonRow";
import {
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useState,
} from "react";

interface SearchFormProps<K> {
  queryParams: Partial<K>;
  onSubmit: Dispatch<SetStateAction<Partial<K> | undefined>>;
  children: ReactNode;
}

export function SearchForm<T>({
  queryParams,
  onSubmit,
  children,
}: SearchFormProps<T>) {
  const [visible, setVisible] = useState(true);

  return (
    <Accordion title="Filtros de busca" open={visible} onToggle={setVisible}>
      <Form<T>
        className="d-flex flex-column"
        onSubmit={(value) => {
          onSubmit(value);
          setVisible(false);
          (document.activeElement as HTMLElement)?.blur();
        }}
        restoredValues={queryParams}
      >
        <div className="d-flex flex-column">{children}</div>
        <div className="d-flex flex-column mt-3">
          <ButtonRow>
            <FormResetButton data-testid="reset-button" />
            <FormSubmitButton data-testid="search-button">
              Buscar
            </FormSubmitButton>
          </ButtonRow>
        </div>
      </Form>
    </Accordion>
  );
}
