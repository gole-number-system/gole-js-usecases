#!/bin/sh
# Run every automated check in the repository.
set -e
cd "$(dirname "$0")/.."
echo "== gole-core (npm) vs official vectors"; npx tsx tests/test_gole_core.ts
echo "== Python helper vs official vectors";  python3 tests/test_gole_py.py
echo "== Python doctests";                    python3 -m doctest shared/gole.py && echo ok
echo "== Django/Jinja filter";                PYTHONPATH=shared python3 -c "import sys; sys.path.insert(0,'23-framework-integrations/snippets'); import django_jinja_filter as f; assert 'class=\"gole\">012747</span>' in str(f.gole_filter('12747.2', 2)); print('ok')"
echo "== Storage packing round-trip";         python3 20-data-storage-and-encoding/storage_analysis.py --count 2000 >/dev/null && echo ok
if [ -f 13-iot-and-embedded-displays/gole_glyphs_16.h ] && command -v cc >/dev/null; then
  echo "== C embedded self-test"
  cc -std=c99 -Wall -Wextra -O2 -o /tmp/gole_embedded 13-iot-and-embedded-displays/gole_embedded.c
  /tmp/gole_embedded | head -3
fi
echo "All checks passed."
