"""Server-side rendering: a Django template filter / Jinja2 filter that emits Gole HTML.

Django: put this in <app>/templatetags/gole_tags.py, then {% load gole_tags %} {{ order.total|gole:2 }}
Jinja2: env.filters["gole"] = gole_filter            {{ order.total | gole(2) }}
Copy shared/gole.py into your project (or install your own package) so `import gole` works.
"""
from html import escape

import gole

try:
    from django import template
    from django.utils.safestring import mark_safe
    register = template.Library()
except ImportError:  # Jinja2 / plain Python
    register = None
    from markupsafe import Markup as mark_safe  # type: ignore


def gole_html(value, decimals=None) -> str:
    opts = {} if decimals in (None, "") else {"decimals": int(decimals)}
    parts = []
    for s in gole.gole_segments(value if isinstance(value, str) else value, **opts):
        if s.type == "number":
            frac = f'<span class="gole">{escape(s.fraction)}</span>' if s.fraction else ""
            parts.append(f'<span class="gole">{escape(s.integer)}</span>{escape(s.separator)}{frac}')
        else:
            parts.append(escape(s.text))
    label = escape(gole.gole_label(value, **opts))
    return f'<span class="gole-number" role="img" aria-label="{label}">{"".join(parts)}</span>'


def gole_filter(value, decimals=None):
    return mark_safe(gole_html(value, decimals))


if register is not None:
    register.filter("gole", gole_filter)
