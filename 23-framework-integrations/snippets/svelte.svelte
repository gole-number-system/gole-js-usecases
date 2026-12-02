<!-- Svelte 5 — official package: @gole-number-system/svelte-gole
     In your root layout: import "@gole-number-system/svelte-gole/styles.css"; -->
<script>
  import { Gole, GoleText, GoleCurrency, GoleDate, GoleTime, gole } from "@gole-number-system/svelte-gole";
  let total = $state(12747.2);
</script>

<Gole value={total} decimals={2} />
<GoleCurrency value={total} currency="INR" locale="en-IN" />
<GoleText text="Invoice 5055-002347, 3 items" />
<GoleDate value="2026-11-20" />
<GoleTime />
<td use:gole={{ value: total, decimals: 2 }}></td>
