"""Copia a versão de teste (pasta teste/) para o app final (raiz). Rode só depois de aprovar o teste.
O manifest fica de fora porque o nome e o ícone de cada versão são diferentes."""
import shutil
from pathlib import Path

raiz = Path(__file__).resolve().parent.parent
teste = raiz / "teste"
for pasta in ("js", "img", "icons", "audio"):
    shutil.rmtree(raiz / pasta)
    shutil.copytree(teste / pasta, raiz / pasta)
for arquivo in ("index.html", "sw.js"):
    shutil.copy2(teste / arquivo, raiz / arquivo)
print("Pronto: a versão de teste foi copiada para o app final. Falta fazer o commit e o push.")
