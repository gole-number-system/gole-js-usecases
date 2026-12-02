// Flutter — official packages: gole_core, flutter_gole, flutter_gole_charts
// (https://github.com/gole-number-system/gole-flutter)
import 'package:flutter/material.dart';
import 'package:flutter_gole/flutter_gole.dart';

class InvoiceTotal extends StatelessWidget {
  const InvoiceTotal({super.key});

  @override
  Widget build(BuildContext context) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Gole(value: 12747.2, decimals: 2),              // [01][27][47].[20]
          const Gole(value: '1863486135148634156'),             // long IDs as strings
          const GoleText('Invoice 5055-002347, 3 items'),
          GoleDate(value: DateTime(2026, 11, 20)),               // [20]/[11]/[20][26]
          const GoleTime(),                                      // live clock HH:mm:ss
        ],
      );
}
// Plain Dart: import 'package:gole_core/gole_core.dart';  toGole(123) == '0123'
