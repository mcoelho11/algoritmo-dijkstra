from flask import Flask, request, jsonify
from flask_cors import CORS
from heapq import heapify, heappop, heappush

app = Flask(__name__)
CORS(app)

graph = {
   'A': {'B': 7, 'D': 5},
   'B': {'A': 7, 'D': 9, 'E': 7, 'C': 8},
   'C': {'B': 8, 'E': 5},
   'D': {'A': 5, 'B': 9, 'E': 15, 'F': 6},
   'E': {'B': 7, 'C': 5, 'D': 15, 'F': 8, 'G': 9},
   'F': {'D': 6, 'E': 8, 'G': 11},
   'G': {'E': 9, 'F': 11},
}

class Graph: 
    def __init__(self, graph: dict = {}):
        self.graph = graph
    
    def dijkstra(self, no_inicial, no_destino):
        distancia = {no: float('inf') for no in graph}
        distancia[no_inicial] = 0
        
        predecessores = {no: None for no in self.graph}
        
        pq = [(0, no_inicial)]
        heapify(pq)
        
        visited = set()
        
        while pq:
            distancia_atual, no_atual = heappop(pq)
            
            if no_atual == no_destino:
                break
            
            if no_atual in visited:
                continue
            visited.add(no_atual)
            
            for vizinho, peso in self.graph[no_atual].items():
                tentativa = distancia_atual + peso
                if tentativa < distancia[vizinho]:
                    distancia[vizinho] = tentativa
                    predecessores[vizinho] = no_atual
                    heappush(pq, (tentativa, vizinho))
        
        caminho = []
        atual = no_destino
        while atual is not None:
            caminho.append(atual)
            atual = predecessores[atual]
        
        return caminho[::-1], distancia[no_destino]
        
        
G = Graph(graph)

@app.route('/dijkstra', methods=['POST'])
def calcular_rota():
    dados = request.get_json()
    
    ponto_a = dados.get('pontoA')
    ponto_b = dados.get('pontoB')
    
    pontos, custo = G.dijkstra(ponto_a, ponto_b)

    return jsonify({
        "resultado": {
            "pontos": pontos,
            "custo": custo
        }
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)