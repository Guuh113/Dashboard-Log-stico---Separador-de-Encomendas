// Estado da Aplicação (Variáveis de Controle Numérico)
let quantidadeAtual = 0;
const LIMITE_MAXIMO = 50;

// Mapeamento dos Elementos do HTML (DOM)
const painel = document.getElementById('painel');
const txtContador = document.getElementById('contador');
const txtStatus = document.getElementById('status-texto');
const infoEsteira = document.getElementById('info-esteira');
const barraProgresso = document.getElementById('barra-progresso');

const btnAdd1 = document.getElementById('btn-add1');
const btnAdd5 = document.getElementById('btn-add5');

/**
 * Atualiza toda a interface visual com base na regra de negócio atual
 */
function atualizarDashboard() {
    // 1. Tratamento de Strings e Números digitais
    const atualFormatado = String(quantidadeAtual).padStart(2, '0');
    const limiteFormatado = String(LIMITE_MAXIMO).padStart(2, '0');
    txtContador.innerText = `${atualFormatado}/${limiteFormatado}`;

    // Atualização da barra gráfica de preenchimento
    const percentual = (quantidadeAtual / LIMITE_MAXIMO) * 100;
    barraProgresso.style.width = `${percentual}%`;

    // 2. Aplicação de Lógica Condicional de Classes CSS
    if (quantidadeAtual >= LIMITE_MAXIMO) {
        definirEstadoLotado();
    } else {
        definirEstadoDisponivel();
    }
}

function definirEstadoLotado() {
    txtStatus.innerText = "Lotação Esgotada";
    txtStatus.className = "texto-status txt-lotado";
    
    painel.className = "dashboard painel-lotado";
    infoEsteira.innerHTML = 'Esteira de Alimentação: <b class="txt-lotado">TRAVADA</b>';
    barraProgresso.style.backgroundColor = "var(--cor-lotado)";

    // Trava os botões de entrada de encomendas
    btnAdd1.disabled = true;
    btnAdd5.disabled = true;
}

function definirEstadoDisponivel() {
    txtStatus.innerText = "Espaço Disponível";
    txtStatus.className = "texto-status txt-disponivel";
    
    painel.className = "dashboard painel-disponivel";
    infoEsteira.innerHTML = 'Esteira de Alimentação: <b class="txt-disponivel">ATIVA</b>';
    barraProgresso.style.backgroundColor = "var(--cor-disponivel)";

    // Destrava botão unitário
    btnAdd1.disabled = false;
    
    // Regra preventiva: Desativa a inserção de lotes se o espaço restante for menor que 5
    if (quantidadeAtual + 5 > LIMITE_MAXIMO) {
        btnAdd5.disabled = true;
    } else {
        btnAdd5.disabled = false;
    }
}

/**
 * Registra a entrada de pacotes
 * @param {number} quantidade - Quantidade a ser somada
 */
function adicionarPacotes(quantidade) {
    if (quantidadeAtual + quantidade <= LIMITE_MAXIMO) {
        quantidadeAtual += quantidade;
    } else {
        quantidadeAtual = LIMITE_MAXIMO;
    }
    atualizarDashboard();
}

/**
 * Zera o contador após o despacho da carga
 */
function despacharCarga() {
    quantidadeAtual = 0;
    atualizarDashboard();
}

// Inicialização automática do painel logístico ao carregar o script
atualizarDashboard();