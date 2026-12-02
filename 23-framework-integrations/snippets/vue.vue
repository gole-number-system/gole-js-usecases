<!-- Vue 3 — official package: @gole-number-system/vue-gole
     main.ts:  import "@gole-number-system/vue-gole/styles.css";
               import { GolePlugin } from "@gole-number-system/vue-gole";
               createApp(App).use(GolePlugin).mount("#app"); -->
<script setup lang="ts">
import { Gole, GoleText, GoleCurrency, vGole } from "@gole-number-system/vue-gole";
defineProps<{ total: number; reference: string }>();
</script>

<template>
  <Gole :value="total" :decimals="2" />
  <GoleCurrency :value="total" currency="INR" locale="en-IN" />
  <GoleText>Invoice 5055-002347, 3 items</GoleText>
  <td v-gole>{{ reference }}</td>
</template>
