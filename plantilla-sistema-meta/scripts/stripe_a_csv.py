#!/usr/bin/env python3
"""Convierte exportaciones de Stripe (JSON) en los dos CSV que lee `cruce_pagos_anuncios.py`.

Uso
  python3 -I scripts/stripe_a_csv.py \
      --pagos pagos_1.json pagos_2.json ... \
      --suscripciones subs_1.json subs_2.json ... \
      --salida datos/cruce

  Escribe `<salida>/entradas.csv` y `<salida>/ingresos.csv`.

Entradas
  --pagos           páginas de PaymentIntents (o Charges) ya pagados, EN ORDEN. Cada fichero es la
                    respuesta de la API tal cual: un objeto con `data: [...]` o una lista. Si la
                    última página dice `has_more`, el script avisa de que faltan páginas.
  --suscripciones   páginas de Subscriptions creadas desde el principio de la cohorte.
                    Si el ingreso no es una suscripción, exporta desde tu sistema un CSV con
                    customer_id, created, status y sáltate este script para esa parte.

Variables de entorno (ninguna clave: este script no llama a Stripe, solo lee ficheros)
  ENTRADA_META_CLAVE    metadato que marca un pago como conversión de entrada (p. ej. `tipo`)
  ENTRADA_META_VALOR    valor de ese metadato (p. ej. `prueba`)
                        Si no se definen, cuentan todos los pagos cargados.
  META_UTM_ID           nombre del metadato con el ID de campaña   (por defecto utm_id)
  META_UTM_TERM         nombre del metadato con el anuncio         (por defecto utm_term)
  META_UTM_SOURCE       (por defecto utm_source)
  META_LANDING          (por defecto landing)
  META_OTRO_CANAL       metadato que indica otro canal de pago     (por defecto gclid)
  EXCLUIR_META          pares clave=valor separados por comas para descartar pagos internos

Privacidad
  Los CSV llevan el identificador de cliente (hace falta para cruzar) pero ningún nombre, email
  ni teléfono. No los subas a un repositorio: déjalos en una carpeta ignorada por git.
"""
import argparse
import csv
import json
import os
import pathlib
import sys

E = os.environ.get
CLAVE, VALOR = E("ENTRADA_META_CLAVE"), E("ENTRADA_META_VALOR")
M_ID, M_TERM = E("META_UTM_ID", "utm_id"), E("META_UTM_TERM", "utm_term")
M_SRC, M_LAND, M_OTRO = E("META_UTM_SOURCE", "utm_source"), E("META_LANDING", "landing"), E("META_OTRO_CANAL", "gclid")
EXCLUIR = dict(p.split("=", 1) for p in E("EXCLUIR_META", "").split(",") if "=" in p)


def cargar(rutas):
    filas, incompleta = [], False
    for r in rutas:
        with open(r, encoding="utf-8") as f:
            j = json.load(f)
        if isinstance(j, dict):
            filas += j.get("data", [])
            incompleta = bool(j.get("has_more"))  # cuenta la de la última página pasada
        else:
            filas += j
            incompleta = False
    vistos, unicas = set(), []
    for x in filas:
        if x.get("id") in vistos:
            continue
        vistos.add(x.get("id"))
        unicas.append(x)
    return unicas, incompleta


def cliente(x):
    c = x.get("customer")
    return c.get("id") if isinstance(c, dict) else (c or "")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--pagos", nargs="+", required=True)
    ap.add_argument("--suscripciones", nargs="*", default=[])
    ap.add_argument("--salida", required=True)
    a = ap.parse_args()

    salida = pathlib.Path(a.salida)
    salida.mkdir(parents=True, exist_ok=True)

    pagos, inc = cargar(a.pagos)
    if inc:
        print("AVISO: la última página de pagos dice que hay más. Faltan páginas.", file=sys.stderr)
    n = 0
    with open(salida / "entradas.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["customer_id", "created", "utm_id", "utm_term", "utm_source", "landing", "otro_canal"])
        for p in pagos:
            m = p.get("metadata") or {}
            if p.get("status") not in ("succeeded", "paid", None) and not p.get("paid"):
                continue
            if CLAVE and m.get(CLAVE) != VALOR:
                continue
            if any(m.get(k) == v for k, v in EXCLUIR.items()):
                continue
            if not cliente(p):
                continue
            w.writerow([cliente(p), p.get("created", ""), m.get(M_ID, ""), m.get(M_TERM, ""), m.get(M_SRC, ""), m.get(M_LAND, ""), m.get(M_OTRO, "")])
            n += 1
    print(f"entradas.csv: {n} filas")

    subs, inc = cargar(a.suscripciones) if a.suscripciones else ([], False)
    if inc:
        print("AVISO: la última página de suscripciones dice que hay más. Faltan páginas.", file=sys.stderr)
    with open(salida / "ingresos.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["customer_id", "created", "status"])
        for s in subs:
            if cliente(s):
                w.writerow([cliente(s), s.get("created", ""), s.get("status", "")])
    print(f"ingresos.csv: {len(subs)} filas")


if __name__ == "__main__":
    main()
