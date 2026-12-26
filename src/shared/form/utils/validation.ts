import type { InputRules } from "@/shared/form/models/props";
import type { FieldValues, ValidationValueMessage } from "react-hook-form";

type Rules = Omit<InputRules<FieldValues>, "validate">;

type RuleValue<R> =
  NonNullable<R> extends infer U
    ? U extends ValidationValueMessage<infer V>
      ? V
      : U
    : never;

export function getRule<N extends keyof Rules>(
  rules: Rules | undefined,
  ruleName: N,
): RuleValue<Rules[N]> | undefined {
  const rule = rules?.[ruleName];

  if (rule === undefined || rule === null) return undefined;

  if (typeof rule === "object" && !(rule instanceof RegExp)) {
    return rule.value as RuleValue<Rules[N]>;
  }

  return rule as unknown as RuleValue<Rules[N]>;
}

/** Regras de texto obrigatório, recusando valores só com espaços. */
export const requiredText = (message: string) => ({
  required: message,
  validate: (value: string) => !!value.trim() || message,
});
