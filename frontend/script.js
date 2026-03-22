async function bindFormulario() {
    const meuForm = document.querySelector("#meu-form");
    const divResultado = document.querySelector("#resultado");

    meuForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const valueA = document.querySelector("#pontoA").value.toUpperCase();
        const valueB = document.querySelector("#pontoB").value.toUpperCase();

        try {
            const response = await fetch("http://127.0.0.1:5000/dijkstra", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    "pontoA": valueA,
                    "pontoB": valueB
                })
            });

            const data = await response.json();

            divResultado.style.display = 'block'
            divResultado.innerHTML = `
            <strong>Caminho:</strong> ${data.resultado.pontos.join(" → ")}<br><strong>Custo:</strong> ${data.resultado.custo}
            `;

            cy.elements().removeClass('highlighted');
            cy.elements().removeClass('highlighted-node');

            const seletoresNos = data.resultado.pontos.map(id => `#${id}`).join(', ');

            const nosCaminho = cy.$(seletoresNos);
            
            nosCaminho.addClass('highlighted-node');

            nosCaminho.edgesWith(nosCaminho).addClass('highlighted');

        } catch (error) {
            divResultado.innerHTML = "Erro: Certifique-se que o servidor Flask está rodando!"
            console.error(error);
        }
    });
}

bindFormulario();

const cy = cytoscape({
    container: document.getElementById('cy'),
    elements: [
        // Nós
        { data: { id: 'A' } }, { data: { id: 'B' } }, { data: { id: 'C' } },
        { data: { id: 'D' } }, { data: { id: 'E' } }, { data: { id: 'F' } }, { data: { id: 'G' } },
        // Arestas 
        { data: { source: 'A', target: 'B', weight: 7 } },
        { data: { source: 'A', target: 'D', weight: 5 } },
        { data: { source: 'B', target: 'C', weight: 8 } },
        { data: { source: 'B', target: 'D', weight: 9 } },
        { data: { source: 'B', target: 'E', weight: 7 } },
        { data: { source: 'C', target: 'E', weight: 5 } },
        { data: { source: 'D', target: 'F', weight: 6 } },
        { data: { source: 'D', target: 'E', weight: 15 } },
        { data: { source: 'E', target: 'F', weight: 8 } },
        { data: { source: 'E', target: 'G', weight: 9 } },
        { data: { source: 'F', target: 'G', weight: 11 } }
    ],
    style: [
        {
            selector: 'node',
            style: {
                'label': 'data(id)',
                'background-color': '#0053be',
                'color': '#fff',
                'text-valign': 'center',
                'text-halign': 'center'
            }
        },
        {
            selector: 'edge',
            style: {
                'label': 'data(weight)',
                'width': 1,
                'color': '#000',
                'line-color': '#888',
                'curve-style': 'straight'
            }
        },
        {
            selector: '.highlighted',
            style: {
                'background-color': '#ff4757',
                'line-color': '#ff4757',
                'width': 4
            }
        },
        {
            selector: '.highlighted-node',
            style: {
                'label': 'data(id)',
                'background-color': '#ff4757',
                'color': '#fff',
            }
        }

    ],
    layout: { name: 'cose' }
});
