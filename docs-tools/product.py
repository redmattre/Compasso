"""Mette il nome del prodotto nelle pagine del manuale.

Nelle pagine si scrive {{ product }}, {{ plugin }} o {{ repo }}; qui vengono
sostituiti con i valori della sezione `extra` di mkdocs.yml. Per cambiare il
nome si cambia mkdocs.yml, e basta.

E' un "hook" di MkDocs (https://www.mkdocs.org/user-guide/configuration/#hooks):
un file Python che MkDocs chiama per ogni pagina, senza plugin da installare.
"""

import re

CHIAVI = ("product", "plugin", "repo")
SEGNAPOSTO = re.compile(r"\{\{\s*(" + "|".join(CHIAVI) + r")\s*\}\}")


def on_page_markdown(markdown, page, config, files):
    extra = config.get("extra", {})

    def sostituisci(m):
        valore = extra.get(m.group(1))
        return str(valore) if valore is not None else m.group(0)

    return SEGNAPOSTO.sub(sostituisci, markdown)
