"use client";

import { GoleProvider, type GoleProps } from "@gole-number-system/react-gole";
import { Gole } from "@/components/Gole";
import type { GoleOptions } from "@gole-number-system/gole-core";

type Props = GoleProps & Pick<GoleOptions, "decimalSeparator" | "grouping">;

/**
 * react-gole's <Gole> takes decimals / minPairs / build as props, but decimalSeparator and grouping only
 * through <GoleProvider>. This accepts all GoleOptions, so `<GoleValue value={v} {...opts} />` is safe.
 * (Spreading opts onto <Gole> directly drops those two options and leaks them to the DOM.)
 */
export default function GoleValue({ decimalSeparator, grouping, ...rest }: Props) {
  if (decimalSeparator === undefined && grouping === undefined) return <Gole {...rest} />;
  return (
    <GoleProvider decimalSeparator={decimalSeparator} grouping={grouping}>
      <Gole {...rest} />
    </GoleProvider>
  );
}
