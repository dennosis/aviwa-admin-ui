import { AdminLayout } from "@/shared/components/layouts/AdminLayout";
import { CheckboxInput } from "@/shared/ui/components/inputs/CheckboxInput";
import { DecimalInput } from "@/shared/ui/components/inputs/DecimalInput";
import { GeneralFileInput } from "@/shared/ui/components/inputs/GeneralFileInput";
import { ImageInput } from "@/shared/ui/components/inputs/ImageInput";
import { IntegerInput } from "@/shared/ui/components/inputs/IntegerInput";
import { PhoneInput } from "@/shared/ui/components/inputs/PhoneInput";
import { RadioInput } from "@/shared/ui/components/inputs/RadioInput";
import { TagInput } from "@/shared/ui/components/inputs/TagInput";

export function DesignSystemPage() {
  return (
    <AdminLayout>
      <h1>Design System</h1>
      <section>
        <h2>Buttons</h2>
        <CheckboxInput checked onChange={(value) => console.log(value)} />
        <DecimalInput value={33} onChange={(value) => console.log(value)} />
        <GeneralFileInput value={[]} onChange={(value) => console.log(value)} />
      </section>
    </AdminLayout>
  );
}
