import { AdminLayout } from "@/shared/components/layouts/AdminLayout";
import { CheckboxInput } from "@/shared/ui/components/inputs/CheckboxInput";
import { DecimalInput } from "@/shared/ui/components/inputs/DecimalInput";
import { GeneralFileInput } from "@/shared/ui/components/inputs/GeneralFileInput";
import { ImageInput } from "@/shared/ui/components/inputs/ImageInput";
import { IntegerInput } from "@/shared/ui/components/inputs/IntegerInput";
import { PhoneInput } from "@/shared/ui/components/inputs/PhoneInput";
import { RadioInput } from "@/shared/ui/components/inputs/RadioInput";
import { Select, MultiSelect } from "@/shared/ui/components/inputs/Select";
import { OptionList } from "@/shared/ui/components/inputs/Select/option-list";
import { TagInput } from "@/shared/ui/components/inputs/TagInput";
import { TextInput } from "@/shared/ui/components/inputs/TextInput";

export function DesignSystemPage() {
  return (
    <AdminLayout>
      <h1>Design System</h1>
      <section>
        <h2>Buttons</h2>
        <CheckboxInput checked onChange={(value) => console.log(value)} />
        <DecimalInput value={33} onChange={(value) => console.log(value)} />
        <GeneralFileInput value={[]} onChange={(value) => console.log(value)} />
        <ImageInput value={[]} onChange={(value) => console.log(value)} />
        <IntegerInput value={42} onChange={(value) => console.log(value)} />
        <PhoneInput value={""} onChange={(value) => console.log(value)} />
        <RadioInput
          items={["option1", "option2", "option3"]}
          value={"option1"}
          trackBy={(item) => item}
          onChange={(value) => console.log(value)}
        >
          {(item) => item}
        </RadioInput>
        <TagInput value={[]} onChange={(value) => console.log(value)} />
        <TextInput value={""} onChange={(value) => console.log(value)} />
      </section>
      <section>
        <h2>Select</h2>
        <div className="space-y-4">
          <div>
            <h3>Single Select</h3>
            <Select value={null} onChange={(value) => console.log(value)}>
              <OptionList
                items={["option1", "option2", "option3"]}
                trackBy={(item) => item}
              />
            </Select>
          </div>
          <div>
            <h3>Multi Select</h3>
            <MultiSelect value={[]} onChange={(value) => console.log(value)}>
              <OptionList
                items={["option1", "option2", "option3", "option4"]}
                trackBy={(item) => item}
              />
            </MultiSelect>
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}
