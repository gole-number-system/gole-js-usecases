// React — official package: @gole-number-system/react-gole (+ react-gole-charts for Recharts)
import "@gole-number-system/react-gole/styles.css"; // font + component styles, once in your app
import { Gole, GoleText, GoleCurrency, GolePercent } from "@gole-number-system/react-gole";

export function OrderSummary({ order }) {
  return (
    <section>
      <h2>Order <Gole value={order.id} /></h2>                       {/* IDs as strings */}
      <p>Total <GoleCurrency value={order.total} currency="INR" locale="en-IN" /></p>
      <p>On time <GolePercent value={order.onTimeRate} /></p>
      <GoleText>{`Shipped 20/11/2026 at 9:05, ${order.items} items`}</GoleText>
    </section>
  );
}
