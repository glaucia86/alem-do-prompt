"""Inferência RDFS, consulta SPARQL, validação SHACL e unicidade no SQLite."""
from pathlib import Path
import sqlite3
from rdflib import Graph, Namespace, RDF
from pyshacl import validate
from owlrl import DeductiveClosure, RDFS_Semantics

base = Path(__file__).resolve().parent
loja = Namespace("urn:loja:")

def ler(arquivo):
    return Graph().parse(base / arquivo, format="turtle")

ontologia = ler("ontologia.ttl")
fatos = ler("fatos.ttl")
shapes = ler("pedido.shacl.ttl")
consulta = (base / "comprador.rq").read_text(encoding="utf-8")
com_inferencia = ontologia + fatos
DeductiveClosure(RDFS_Semantics).expand(com_inferencia)
for pessoa in (loja.ana, loja.bruno):
    assert (pessoa, RDF.type, loja.Comprador) not in fatos
    assert (pessoa, RDF.type, loja.Comprador) in com_inferencia
    assert (pessoa, RDF.type, loja.Pessoa) in com_inferencia
assert (loja.bruno, RDF.type, loja.Atendente) in com_inferencia
assert (loja.bruno, loja.fezPedido, loja.pedido42) not in com_inferencia
print("RDFS infere que Ana e Bruno são compradores. Bruno também é atendente.")

def compradores(g):
    return {r.comprador for r in g.query(consulta)}

def valido(g):
    return validate(g, shacl_graph=shapes, inference="none")[0]

assert compradores(com_inferencia) == {loja.ana}
assert valido(fatos)
assert not valido(Graph())
assert not fatos.query("ASK { <urn:loja:bruno> <urn:loja:fezPedido> <urn:loja:pedido42> }").askAnswer
print("SPARQL identifica Ana como a única compradora do pedido 42.")
fatos.remove((loja.ana, loja.fezPedido, loja.pedido42))
assert compradores(fatos) == set()
assert not valido(fatos)
# A integração copiou o ID de quem atendeu. A contagem é válida, o vínculo está errado.
fatos.add((loja.bruno, loja.fezPedido, loja.pedido42))
assert valido(fatos)
assert compradores(fatos) == {loja.bruno}
assert compradores(fatos) != compradores(com_inferencia)
print("SHACL aceita o ID errado quando ele é o único. Confira o mapeamento com Vendas.")
fatos.add((loja.ana, loja.fezPedido, loja.pedido42))
assert len(compradores(fatos)) == 2
assert not valido(fatos)
print("SHACL rejeita o pedido sem comprador ou com dois compradores.")

# Exemplo local sem gateway externo. Uma linha é o próprio crédito na carteira.
with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE creditos (pedido_id INTEGER PRIMARY KEY, pessoa TEXT NOT NULL, centavos INTEGER NOT NULL)")
    sql = """INSERT INTO creditos (pedido_id, pessoa, centavos)
             VALUES (?, ?, ?) ON CONFLICT (pedido_id) DO NOTHING"""
    for esperado in (1, 0):
        assert db.execute(sql, (42, 'ana', 10000)).rowcount == esperado
    assert db.execute("SELECT pessoa, SUM(centavos) FROM creditos GROUP BY pessoa").fetchall() == [('ana', 10000)]
print("SQLite registra um único crédito de 10.000 centavos em duas tentativas.")
