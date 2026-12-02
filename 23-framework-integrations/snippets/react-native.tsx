// React Native / Expo — official package: @gole-number-system/react-native-gole (uses the PUA build)
import { useFonts } from "expo-font";
import { Gole, GoleText, GoleDate, goleFontFamily } from "@gole-number-system/react-native-gole";
import { GoleStandardPUA } from "@gole-number-system/react-native-gole/fonts";

export default function App() {
  const [loaded] = useFonts({ [goleFontFamily()]: GoleStandardPUA });
  if (!loaded) return null;
  return (
    <>
      <Gole value={12747.2} decimals={2} style={{ fontSize: 32 }} />
      <GoleText>Invoice 5055-002347, 3 items</GoleText>
      <GoleDate value="2026-11-20" />
    </>
  );
}
