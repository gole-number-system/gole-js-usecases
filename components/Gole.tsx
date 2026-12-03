"use client";

/**
 * Thin wrappers around @gole-number-system/react-gole that respect the "Show decimal digits" switch.
 *
 * Switch off: render exactly what react-gole renders (padded digits in the GoleStandard font).
 * Switch on:  render the ordinary decimal value (goleLabel), so `123` reads "123", not the padded "0123".
 *
 * Demos import Gole / GoleText / GoleSymbol from here instead of from react-gole directly.
 */
import { forwardRef, type ElementType } from "react";
import {
  Gole as RGole,
  GoleSymbol as RGoleSymbol,
  GoleText as RGoleText,
  useGoleConfig,
  type GoleProps,
  type GoleSymbolProps,
  type GoleTextProps,
} from "@gole-number-system/react-gole";
import { goleLabel } from "@gole-number-system/gole-core";
import { useFrame } from "./AppFrame";

const cx = (...names: Array<string | undefined | false>) => names.filter(Boolean).join(" ");

export const Gole = forwardRef<HTMLElement, GoleProps>(function Gole(props, ref) {
  const { showDecimal } = useFrame();
  const config = useGoleConfig();
  if (!showDecimal) return <RGole ref={ref} {...props} />;
  const { value, decimals, minPairs, build, as: Tag = "span" as ElementType, label, className, ...rest } = props;
  void minPairs; void build; // padding/build options only affect the Gole rendering
  const text = goleLabel(value, { decimals, decimalSeparator: config.decimalSeparator, grouping: config.grouping });
  return (
    <Tag ref={ref} {...rest} className={cx("gole-number", "decimal", className)} title={label}>
      {text}
    </Tag>
  );
});

export const GoleText = forwardRef<HTMLElement, GoleTextProps>(function GoleText(props, ref) {
  const { showDecimal } = useFrame();
  if (!showDecimal) return <RGoleText ref={ref} {...props} />;
  const { children, build, minPairs, decimalSeparator, grouping, as: Tag = "span" as ElementType, ...rest } = props;
  void build; void minPairs; void decimalSeparator; void grouping;
  return <Tag ref={ref} {...rest}>{children}</Tag>;
});

export const GoleSymbol = forwardRef<HTMLSpanElement, GoleSymbolProps>(function GoleSymbol(props, ref) {
  const { showDecimal } = useFrame();
  if (!showDecimal) return <RGoleSymbol ref={ref} {...props} />;
  const { value, build, className, ...rest } = props;
  void build;
  return <span ref={ref} {...rest} className={className}>{String(value)}</span>;
});
