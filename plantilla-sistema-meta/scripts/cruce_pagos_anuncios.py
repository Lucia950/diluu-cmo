#!/usr/bin/env python3
"""Cruce pagos <-> anuncios: de la conversión de entrada al cliente que paga, por campaña y anuncio.

Qué contesta
  Cuánto cuesta de verdad un cliente que paga, por campaña y por anuncio, frente a lo que
  cuesta la conversión de entrada (la que ve el píxel). No decide nada: cuenta.

Uso
  python3 -I scripts/cruce_pagos_anuncios.py \
      --entradas entradas.csv --ingresos ingresos.csv [--gasto gasto.csv] \
      --cohorte-desde 2027-01-04 --cohorte-hasta 2027-01-17 \
      [--madurez-dias 14] [--por-anuncio] [--nombres campanas.csv]

Entradas (CSV con cabecera; las columnas que falten se tratan como vacías)
  --entradas   una fila por conversión de entrada PAGADA o confirmada:
                 customer_id   identificador de cliente del sistema de pagos o del CRM
                 created       fecha y hora, ISO 8601 o epoch en segundos (UTC)
                 utm_id        ID de la campaña (lo guarda la landing en el pago)
                 utm_term      nombre del anuncio, ENTERO
                 utm_source    origen (facebook, google, ...)
                 landing       landing o línea de producto
                 otro_canal    cualquier valor no vacío = llegó por otro canal de pago
  --ingresos   una fila por ingreso real (suscripción, matrícula, venta cerrada):
                 customer_id, created, status
               Se ignoran los estados de ESTADOS_INCOMPLETOS.
  --gasto      gasto de los días de la cohorte:
                 campaign_id, ad_name (opcional), cost
  --nombres    campaign_id, campaign_name (solo para rotular la salida)

  `scripts/stripe_a_csv.py` genera los dos primeros desde exportaciones de Stripe. Con otro
  procesador o un CRM basta con exportar esas columnas.

Variables de entorno (opcionales)
  ZONA_HORARIA          zona de la cuenta publicitaria para cortar los días (por defecto UTC)
  ESTADOS_INCOMPLETOS   estados de ingreso que no cuentan, separados por comas
                        (por defecto: incomplete,incomplete_expired)
  MINIMO_ENTRADAS       por debajo, la fila se marca «ruido» (por defecto 15)
  MINIMO_CLIENTES       por debajo, la fila se marca «ruido» (por defecto 5)

Reglas que protege
  - Cliente = customer_id, no la fila. Se toma la PRIMERA entrada de cada cliente entre las
    cargadas; la cohorte son los clientes cuya primera entrada cae en la ventana.
  - Cliente que paga = tiene un ingreso completado en los `--madurez-dias` días siguientes a
    su primera entrada (sin el parámetro, cualquier ingreso posterior cargado).
  - La atribución es la del utm guardado en esa primera entrada (último clic): techo de coste.
  - Por anuncio se cuenta por el par utm_id + utm_term entero.
  - Carga entradas desde unas 4 semanas antes de la cohorte: si no, un cliente antiguo que
    repite parecerá nuevo. El script avisa si las entradas no empiezan antes de la cohorte.

Salida
  Solo agregados: ningún nombre, email, teléfono ni identificador de cliente.
"""
import argparse
import collections
import csv
import datetime as dt
import os
import sys
from zoneinfo import ZoneInfo

TZ = ZoneInfo(os.environ.get("ZONA_HORARIA", "UTC"))
INCOMPLETOS = tuple(
    s.strip() for s in os.environ.get("ESTADOS_INCOMPLETOS", "incomplete,incomplete_expired").split(",") if s.strip()
)
MIN_ENTRADAS = int(os.environ.get("MINIMO_ENTRADAS", "15"))
MIN_CLIENTES = int(os.environ.get("MINIMO_CLIENTES", "5"))


def leer(ruta):
    with open(ruta, newline="", encoding="utf-8-sig") as f:
        return [{k: (v or "").strip() for k, v in fila.items()} for fila in csv.DictReader(f)]


def momento(valor):
    """ISO 8601 o epoch en segundos -> datetime con zona, en la zona de la cuenta."""
    if not valor:
        return None
    try:
        d = dt.datetime.fromtimestamp(float(valor), tz=dt.timezone.utc)
    except ValueError:
        d = dt.datetime.fromisoformat(valor.replace("Z", "+00:00"))
        if d.tzinfo is None:
            d = d.replace(tzinfo=dt.timezone.utc)
    return d.astimezone(TZ)


def dia(texto):
    return dt.date.fromisoformat(texto)


def numero(texto):
    try:
        return float(texto.replace(",", "."))
    except (ValueError, AttributeError):
        return 0.0


def origen(fila):
    if fila.get("otro_canal"):
        return "Otro canal de pago"
    if fila.get("utm_id"):
        return "Meta (con utm_id)"
    if fila.get("utm_source"):
        return "Con utm, sin campaña: " + fila["utm_source"]
    return "Sin anuncio"


def fmt(x, dec=1):
    return "—" if x is None else f"{x:,.{dec}f}".replace(",", " ").replace(".", ",")


def tabla(titulo, cabecera, filas):
    print(f"\n## {titulo}\n")
    print("| " + " | ".join(cabecera) + " |")
    print("|" + "---|" * len(cabecera))
    for f in filas:
        print("| " + " | ".join(str(c) for c in f) + " |")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--entradas", required=True)
    ap.add_argument("--ingresos", required=True)
    ap.add_argument("--gasto")
    ap.add_argument("--nombres")
    ap.add_argument("--cohorte-desde", required=True)
    ap.add_argument("--cohorte-hasta", required=True)
    ap.add_argument("--madurez-dias", type=int)
    ap.add_argument("--por-anuncio", action="store_true")
    a = ap.parse_args()

    desde, hasta = dia(a.cohorte_desde), dia(a.cohorte_hasta)
    entradas = [e for e in leer(a.entradas) if e.get("customer_id") and momento(e.get("created"))]
    ingresos = [
        i
        for i in leer(a.ingresos)
        if i.get("customer_id") and momento(i.get("created")) and i.get("status", "") not in INCOMPLETOS
    ]
    if not entradas:
        sys.exit("No hay entradas con customer_id y fecha.")

    # Primera entrada de cada cliente
    primera = {}
    for e in sorted(entradas, key=lambda x: momento(x["created"])):
        primera.setdefault(e["customer_id"], e)
    mas_antigua = min(momento(e["created"]).date() for e in entradas)
    if mas_antigua >= desde:
        print(
            f"AVISO: las entradas cargadas empiezan el {mas_antigua}, no antes de la cohorte ({desde}). "
            "Un cliente antiguo que repite puede contar como nuevo. Carga unas 4 semanas más hacia atrás.",
            file=sys.stderr,
        )

    # Primer ingreso completado de cada cliente
    primer_ingreso = {}
    for i in sorted(ingresos, key=lambda x: momento(x["created"])):
        primer_ingreso.setdefault(i["customer_id"], momento(i["created"]))

    cohorte = {c: e for c, e in primera.items() if desde <= momento(e["created"]).date() <= hasta}

    def paga(cliente, entrada):
        t = primer_ingreso.get(cliente)
        if t is None:
            return False
        t0 = momento(entrada["created"])
        if t < t0:
            return False
        return a.madurez_dias is None or (t - t0).days <= a.madurez_dias

    nombres = {n["campaign_id"]: n.get("campaign_name", "") for n in leer(a.nombres)} if a.nombres else {}
    gasto_c, gasto_a = collections.Counter(), collections.Counter()
    if a.gasto:
        for g in leer(a.gasto):
            gasto_c[g.get("campaign_id", "")] += numero(g.get("cost", "0"))
            gasto_a[(g.get("campaign_id", ""), g.get("ad_name", ""))] += numero(g.get("cost", "0"))

    print(f"# Cruce pagos ↔ anuncios — cohorte {desde} → {hasta} ({TZ.key})")
    madurez = f"{a.madurez_dias} días" if a.madurez_dias is not None else "todo lo cargado"
    print(f"\nClientes cuya primera entrada cae en la ventana: **{len(cohorte)}**. Ventana para pagar: {madurez}.")
    print("Atribución: utm guardado en la primera entrada (último clic = techo de coste). Solo agregados.")

    # Por origen
    por_origen = collections.defaultdict(lambda: [0, 0])
    for c, e in cohorte.items():
        o = origen(e)
        por_origen[o][0] += 1
        por_origen[o][1] += paga(c, e)
    filas = [
        (o, n, p, f"{100 * p / n:.0f} %" if n else "—")
        for o, (n, p) in sorted(por_origen.items(), key=lambda kv: -kv[1][0])
    ]
    total_n = sum(v[0] for v in por_origen.values())
    total_p = sum(v[1] for v in por_origen.values())
    filas.append(("**Total**", total_n, total_p, f"{100 * total_p / total_n:.0f} %" if total_n else "—"))
    tabla("Por origen", ["Origen", "Clientes con entrada", "Clientes que pagan", "Entrada → cliente"], filas)

    # Por campaña
    def bloque(clave, gasto, titulo, cab0):
        cuenta = collections.defaultdict(lambda: [0, 0])
        for c, e in cohorte.items():
            if not e.get("utm_id") or e.get("otro_canal"):
                continue
            k = clave(e)
            cuenta[k][0] += 1
            cuenta[k][1] += paga(c, e)
        claves = set(cuenta) | {k for k in gasto if gasto[k] and k != "" and k != ("", "")}
        filas = []
        for k in sorted(claves, key=lambda k: -(gasto.get(k, 0) or cuenta[k][0])):
            n, p = cuenta[k]
            g = gasto.get(k)
            etiqueta = k if isinstance(k, str) else " · ".join(x for x in k if x)
            if isinstance(k, str) and nombres.get(k):
                etiqueta = f"{nombres[k]} ({k})"
            ruido = "ruido" if (n < MIN_ENTRADAS or p < MIN_CLIENTES) else ""
            filas.append(
                (
                    etiqueta,
                    fmt(g, 0) if g else "—",
                    n,
                    p,
                    fmt(g / n) if g and n else "—",
                    fmt(g / p) if g and p else "—",
                    f"{100 * p / n:.0f} %" if n else "—",
                    ruido,
                )
            )
        tabla(
            titulo,
            [cab0, "Gasto", "Entradas pagadas", "Clientes que pagan", "Coste por entrada", "Coste por cliente", "Entrada → cliente", ""],
            filas,
        )

    bloque(lambda e: e["utm_id"], gasto_c, "Por campaña (utm_id)", "Campaña")
    if a.por_anuncio:
        bloque(lambda e: (e["utm_id"], e.get("utm_term", "")), gasto_a, "Por anuncio (utm_id + utm_term)", "Campaña · anuncio")

    if a.gasto:
        g_total = sum(gasto_c.values())
        con_utm = sum(1 for e in cohorte.values() if e.get("utm_id") and not e.get("otro_canal"))
        sin_otro = sum(1 for e in cohorte.values() if not e.get("otro_canal"))
        pagan_sin_otro = sum(paga(c, e) for c, e in cohorte.items() if not e.get("otro_canal"))
        print("\n## Tres varas de la cuenta\n")
        print(f"- Gasto cargado: {fmt(g_total, 0)}")
        print(f"- Por caja (gasto ÷ entradas sin otro canal de pago, {sin_otro}): {fmt(g_total / sin_otro) if sin_otro else '—'}")
        print(f"- Por utm (gasto ÷ entradas con utm_id, {con_utm}): {fmt(g_total / con_utm) if con_utm else '—'}")
        print(f"- Por cliente que paga, por caja ({pagan_sin_otro}): {fmt(g_total / pagan_sin_otro) if pagan_sin_otro else '—'}")
        print("\nEl coste real está entre «por caja» (halaga a los anuncios) y «por utm» (solo lo demostrable).")

    print(f"\nFilas con menos de {MIN_ENTRADAS} entradas o {MIN_CLIENTES} clientes: ruido, no deciden.")


if __name__ == "__main__":
    main()
