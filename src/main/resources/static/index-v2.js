<script>
console.log("JS carregou");  // ← teste

const API_URL = "http://localhost:8080/api/cervejas";

// elementos
const emptyText = document.querySelector('.empty');
const listContainer = document.querySelector('.list');
const btnCadastrar = document.querySelector('.btn');
const inputNome = document.querySelector('#nomeCerveja');


// ===== BUSCAR CERVEJAS DO BANCO =====
function loadCervejas() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => renderLista(data))
        .catch(err => console.error("Erro ao carregar:", err));
}

// ===== EXIBIR A LISTA NA TELA =====
function renderLista(cervejas) {
    if (!cervejas || cervejas.length === 0) {
        emptyText.style.display = 'block';
        listContainer.innerHTML = '';
        return;
    }

    emptyText.style.display = 'none';

    listContainer.innerHTML = cervejas.map(c => `
        <div class="item">
            <div class="info">
                <p class="id">ID: ${c.id}</p>
                <p class="nome">${c.nome}</p>
            </div>
            <button class="remove-btn" onclick="remover(${c.id})">🗑️</button>
        </div>
    `).join('');
}

// ===== CADASTRAR NO BANCO VIA POST =====
function cadastrar() {

    const nome = inputNome.value.trim();

    if (!nome) {
        alert("Digite o nome da cerveja.");
        return;
    }

    const novaCerveja = {
        nome: nome
    };

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novaCerveja)
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Erro ao salvar no banco");
        }
        return res.json();
    })
    .then(() => {
        inputNome.value = "";
        loadCervejas();
    })
    .catch(err => console.error(err));
}


// ===== REMOVER CERVEJA =====
function remover(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => loadCervejas())
    .catch(err => console.error("Erro ao deletar:", err));
}

// evento do botão
btnCadastrar.addEventListener("click", cadastrar);

// carrega a lista ao abrir a página
loadCervejas();
</script>
