// =========================================================================
// CONFIGURAÇÕES
// =========================================================================

// 1. Data de Início da Jornada (necessária para calcular a porcentagem de progresso)
// Configurada baseada no primeiro selo visual da timeline (2024)
const dataInicio = new Date("2026-05-01T00:00:00").getTime();

// 2. Data final configurada para 2 anos a partir de 19/05/2026 -> 19/05/2028
const dataFinal = new Date("2028-05-19T00:00:00").getTime();

// 3. Telefone de Contato
const telefoneContato = "(86) 98184-6148"; 

// =========================================================================

// Função para atualizar os números do contador regressivo
function atualizarContagem() {
    const agora = new Date().getTime();
    const diferenca = dataFinal - agora;

    if (diferenca > 0) {
        const diasTotais = Math.floor(diferenca / (1000 * 60 * 60 * 24));
        
        // Separa anos e dias restantes
        const anos = Math.floor(diasTotais / 365);
        const dias = diasTotais % 365;
        const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        document.getElementById("anos").innerText = anos;
        document.getElementById("dias").innerText = dias.toString().padStart(3, '0');
        document.getElementById("horas").innerText = horas.toString().padStart(2, '0');
    } else {
        // Quando o tempo acabar
        document.getElementById("anos").innerText = "0";
        document.getElementById("dias").innerText = "000";
        document.getElementById("horas").innerText = "00";
    }
}

// Função para mover a barra e o marcador de progresso
function atualizarBarraProgresso() {
    const agora = new Date().getTime();
    
    // Calcula a duração total e quanto tempo já passou
    const totalTempoJornada = dataFinal - dataInicio;
    const tempoDecorrido = agora - dataInicio;
    
    // Calcula a porcentagem (Limitada entre 0 e 100)
    let porcentagem = (tempoDecorrido / totalTempoJornada) * 100;
    
    if (porcentagem > 100) porcentagem = 100;
    if (porcentagem < 0) porcentagem = 0;

    // Obtém os elementos DOM
    const progressFill = document.getElementById("progress-fill");
    const progressMarker = document.getElementById("progress-marker");

    // Aplica a porcentagem calculada ao CSS
    if (progressFill && progressMarker) {
        // Atualiza a largura do preenchimento da barra
        progressFill.style.width = `${porcentagem}%`;
        // Atualiza a posição 'left' do marcador
        progressMarker.style.left = `${porcentagem}%`;
    }
}

// Lógica de interação do botão "Prefiro não esperar"
const btnEsperar = document.getElementById("btn-esperar");
const divNumero = document.getElementById("numero-revelado");

if (btnEsperar && divNumero) {
    btnEsperar.addEventListener("click", function() {
        // Esconde o botão
        this.style.display = "none";
        
        // Insere o número e aplica a classe de animação para revelar
        divNumero.innerText = telefoneContato;
        divNumero.className = "numero-revelado"; // Muda de numero-oculto para numero-revelado
    });
}

// Inicia o contador (atualiza a cada segundo)
setInterval(atualizarContagem, 1000);
atualizarContagem(); // Primeira execução imediata

// Inicia o movimento da barra (pode atualizar com menos frequência, ex: a cada 5 segundos, 
// pois o CSS lida com a transição suave. Ou manter 1s para precisão máxima)
setInterval(atualizarBarraProgresso, 1000);
atualizarBarraProgresso(); // Primeira execução imediata