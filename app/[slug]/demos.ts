/** Each example's React demo lives in its own folder: <slug>/Demo.tsx. */
import type { ComponentType } from "react";
import Demo01 from "@/01-decimal-to-gole-converter/Demo";
import Demo02 from "@/02-fractions-signs-and-mixed-text/Demo";
import Demo03 from "@/03-dates-and-calendars/Demo";
import Demo04 from "@/04-digital-and-analog-clock/Demo";
import Demo05 from "@/05-calculator/Demo";
import Demo06 from "@/06-logistics-shipping-label/Demo";
import Demo07 from "@/07-invoice-and-billing/Demo";
import Demo08 from "@/08-banking-and-fintech/Demo";
import Demo09 from "@/09-stock-market-dashboard/Demo";
import Demo10 from "@/10-charts-and-data-visualization/Demo";
import Demo11 from "@/11-tables-and-spreadsheets/Demo";
import Demo12 from "@/12-speedometer-and-odometer/Demo";
import Demo13 from "@/13-iot-and-embedded-displays/Demo";
import Demo14 from "@/14-scientific-and-astronomical-numbers/Demo";
import Demo15 from "@/15-identifiers-phones-ids-and-codes/Demo";
import Demo16 from "@/16-education-and-games/Demo";
import Demo17 from "@/17-warehouse-and-inventory/Demo";
import Demo18 from "@/18-print-pdf-and-images/Demo";
import Demo19 from "@/19-accessibility-and-copy-paste/Demo";
import Demo20 from "@/20-data-storage-and-encoding/Demo";
import Demo21 from "@/21-ai-agents-and-mcp-server/Demo";
import Demo22 from "@/22-cryptography-keys-and-verification/Demo";
import Demo23 from "@/23-framework-integrations/Demo";
import Demo24 from "@/24-healthcare-vitals-monitor/Demo";
import Demo25 from "@/25-sports-scoreboard/Demo";
import Demo26 from "@/26-transport-departure-board/Demo";

export const DEMOS: Record<string, ComponentType> = {
  "01-decimal-to-gole-converter": Demo01,
  "02-fractions-signs-and-mixed-text": Demo02,
  "03-dates-and-calendars": Demo03,
  "04-digital-and-analog-clock": Demo04,
  "05-calculator": Demo05,
  "06-logistics-shipping-label": Demo06,
  "07-invoice-and-billing": Demo07,
  "08-banking-and-fintech": Demo08,
  "09-stock-market-dashboard": Demo09,
  "10-charts-and-data-visualization": Demo10,
  "11-tables-and-spreadsheets": Demo11,
  "12-speedometer-and-odometer": Demo12,
  "13-iot-and-embedded-displays": Demo13,
  "14-scientific-and-astronomical-numbers": Demo14,
  "15-identifiers-phones-ids-and-codes": Demo15,
  "16-education-and-games": Demo16,
  "17-warehouse-and-inventory": Demo17,
  "18-print-pdf-and-images": Demo18,
  "19-accessibility-and-copy-paste": Demo19,
  "20-data-storage-and-encoding": Demo20,
  "21-ai-agents-and-mcp-server": Demo21,
  "22-cryptography-keys-and-verification": Demo22,
  "23-framework-integrations": Demo23,
  "24-healthcare-vitals-monitor": Demo24,
  "25-sports-scoreboard": Demo25,
  "26-transport-departure-board": Demo26,
};
