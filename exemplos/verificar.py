"""Consulta SPARQL e validação SHACL dos slides 7 e 8. Exige rdflib e pyshacl."""
from pathlib import Path
from rdflib import Graph, Literal, Namespace, RDF
from pyshacl import validate

base = Path(__file__).resolve().parent
fab = Namespace("urn:fabrica:")
g = Graph().parse(base / "fabrica.ttl", format="turtle")
shapes = Graph().parse(base / "saldo.shacl.ttl", format="turtle")
query = (base / "ordens.rq").read_text(encoding="utf-8")
orders = {row.ordem for row in g.query(query)}
assert orders == {fab.OF52}, orders
print("A consulta encontrou somente OF-52.")

def valid(graph):
    # Verificar o alvo também evita sucesso por ausência de nós do tipo Saldo.
    return (fab.Saldo17, RDF.type, fab.Saldo) in graph and validate(
        graph, shacl_graph=shapes, inference="none")[0]

assert valid(g)
g.remove((fab.Saldo17, fab.reservado, None))
assert not valid(g)
g.add((fab.Saldo17, fab.reservado, Literal(0)))
assert valid(g)  # Simula a validação isolada do campo, sem reconciliar os demais registros.
g.remove((fab.Saldo17, RDF.type, fab.Saldo))
assert not valid(g)
print("Campo validado com 40, ausência, zero e alvo ausente.")
