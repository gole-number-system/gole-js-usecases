// Angular 21/22 — official package: @gole-number-system/angular-gole (standalone, no NgModule)
// styles: @import "@gole-number-system/gole-core/gole.css";
import { Component } from "@angular/core";
import { GoleDirective, GoleFormatDirective, GolePipe, GoleTextDirective } from "@gole-number-system/angular-gole";

@Component({
  selector: "app-invoice",
  imports: [GoleDirective, GoleTextDirective, GoleFormatDirective, GolePipe],
  template: `
    <span [gole]="987654"></span>                              <!-- [98][76][54] -->
    <td [gole]="total" [goleDecimals]="2"></td>                <!-- [01][27][47].[20] -->
    <p [goleText]="'Invoice 5055-002347, 3 items'"></p>
    <span [goleFormat]="total" goleCurrency="INR"></span>
    <time [goleDate]="createdAt"></time>
  `,
})
export class InvoiceComponent {
  total = 12747.2;
  createdAt = new Date();
}
