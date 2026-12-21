import type { ComponentProps } from "react";

type Props = Pick<ComponentProps<"input">, "id" | "disabled" | "placeholder" | "aria-invalid" | "aria-describedby"> & {
  draft: string;
  appliedValue?: number;
  min: number;
  max: number;
  onDraftChange: (draft: string) => void;
};

function PixelInput({ draft, appliedValue, min, max, onDraftChange, ...inputProps }: Props) {
  return (
    <input
      {...inputProps}
      type="text"
      inputMode="numeric"
      role="spinbutton"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={appliedValue}
      aria-valuetext={appliedValue === undefined ? undefined : `${appliedValue} px`}
      value={draft}
      onChange={(event) => onDraftChange(event.target.value)}
      onBlur={() => {
        const trimmed = draft.trim();
        if (trimmed !== draft) onDraftChange(trimmed);
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.nativeEvent.isComposing) return;
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        if (appliedValue === undefined) return;

        event.preventDefault();
        const step = event.key === "ArrowUp" ? 1 : -1;
        const nextValue = Math.min(max, Math.max(min, appliedValue + step));
        onDraftChange(String(nextValue));
      }}
    />
  );
}

export default PixelInput;
