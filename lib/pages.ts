/** Single source of truth for the example list: sidebar, overview cards, routes and metadata. */

export type Page = {
  /** Folder name and URL path, e.g. "01-decimal-to-gole-converter". */
  slug: string;
  /** Two-digit number, e.g. "01". */
  n: string;
  title: string;
  /** Sample shown on the overview card. */
  sample: string;
};

const LIST: [string, string, string][] = [
  ["01-decimal-to-gole-converter", "Decimal → Gole converter", "123"],
  ["02-fractions-signs-and-mixed-text", "Fractions, signs and mixed text", "-4.5 kg"],
  ["03-dates-and-calendars", "Dates and calendars", "30/11/2026"],
  ["04-digital-and-analog-clock", "Digital and analog clock", "09:05:07"],
  ["05-calculator", "Calculator and base-100 arithmetic", "1111111110"],
  ["06-logistics-shipping-label", "Logistics shipping label", "1863486135148634156"],
  ["07-invoice-and-billing", "Invoices and shopping bills", "₹12020.66"],
  ["08-banking-and-fintech", "Banking and fintech", "50100234567891"],
  ["09-stock-market-dashboard", "Stock market dashboard", "24315.60"],
  ["10-charts-and-data-visualization", "Charts and data visualization", "41230"],
  ["11-tables-and-spreadsheets", "Tables and spreadsheets", "500081"],
  ["12-speedometer-and-odometer", "Speedometer and odometer", "48213.4 km"],
  ["13-iot-and-embedded-displays", "IoT and embedded displays", "18452.75 kWh"],
  ["14-scientific-and-astronomical-numbers", "Scientific and astronomical numbers", "384400000"],
  ["15-identifiers-phones-ids-and-codes", "Identifiers: phones, IDs, codes", "+91 98480 22338"],
  ["16-education-and-games", "Education and games", "2048"],
  ["17-warehouse-and-inventory", "Warehouse and inventory", "07-12-03-41"],
  ["18-print-pdf-and-images", "Print, PDF, canvas and images", "125000.00"],
  ["19-accessibility-and-copy-paste", "Accessibility and copy-paste", "4521"],
  ["20-data-storage-and-encoding", "Data storage and encoding", "10 bytes"],
  ["21-ai-agents-and-mcp-server", "AI agents and MCP server", "97.35%"],
  ["22-cryptography-keys-and-verification", "Keys and human verification", "60 → 30"],
  ["23-framework-integrations", "Framework integrations", "12747.20"],
  ["24-healthcare-vitals-monitor", "Healthcare vitals monitor", "122/78"],
  ["25-sports-scoreboard", "Sports scoreboard", "187/3"],
  ["26-transport-departure-board", "Transport departure board", "12723"],
];

export const PAGES: Page[] = LIST.map(([slug, title, sample]) => ({ slug, n: slug.slice(0, 2), title, sample }));

export const GROUPS: [string, string[]][] = [
  ["Fundamentals", ["01", "02", "19"]],
  ["Time and everyday displays", ["03", "04", "05", "12", "24", "25", "26"]],
  ["Business and operations", ["06", "07", "08", "09", "17"]],
  ["Data and visualization", ["10", "11", "14", "20"]],
  ["IDs, security and devices", ["13", "15", "22"]],
  ["Learning, AI and building", ["16", "18", "21", "23"]],
];

export const bySlug = (slug: string) => PAGES.find((p) => p.slug === slug);
export const byNum = (n: string) => PAGES.find((p) => p.n === n)!;

export const REPO_URL = "https://github.com/gole-number-system/gole-js-usecases";
/** Link to a file in the GitHub repository, e.g. repoFile("05-calculator/README.md"). */
export const repoFile = (path: string) => `${REPO_URL}/blob/main/${path}`;
