import { Switch } from "@/components/ui/switch";
import type { SwitchProps } from "@radix-ui/react-switch";
import {
  useEffect,
  useState,
  type ComponentProps,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react";

const htmlDocument = document.documentElement;

export default function ToggleTheme(
  props: ComponentProps<
    ForwardRefExoticComponent<SwitchProps & RefAttributes<HTMLButtonElement>>
  >,
) {
  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    if (isChecked) htmlDocument.classList.add("dark");
    else htmlDocument.classList.remove("dark");
  }, [isChecked]);

  return <Switch onCheckedChange={setIsChecked} {...props} />;
}
