const form = document.getElementById('formFolha');

form.addEventListener('submit', function (event) {
    // Impede o recarregamento da página
    event.preventDefault();

    // Captura do valor bruto e conversão para número
    const bruto = parseFloat(document.getElementById('salarioBruto').value);

    // Variáveis de controle
    let inss = 0;
    let irrf = 0;
    const feedback = document.getElementById('feedbackIR');

    // --- 1. CÁLCULO DO INSS (Tabela Progressiva 2026) ---
    if (bruto <= 1621.00) {
        inss = bruto * 0.075;
    } else if (bruto <= 2902.84) {
        inss = (bruto * 0.09) - 24.32;
    } else if (bruto <= 4354.27) {
        inss = (bruto * 0.12) - 111.40;
    } else {
        // Teto máximo de desconto para 2026
        inss = 988.09;
    }

    // --- 2. CÁLCULO DO IRRF E FEEDBACK ---
    // A base de cálculo é o Salário Bruto menos o INSS
    let baseCalculo = bruto - inss;

    // Regra: Isenção se a base for até R$ 5.000,00
    if (baseCalculo <= 5000.00) {
        irrf = 0;
        // Mensagem de feedback solicitada
        feedback.innerText = "Você está isento de Imposto de Renda em 2026!";
    } else {
        // Cálculo sobre o excedente de 5k
        irrf = (baseCalculo - 5000.00) * 0.275;
        // Limpa a mensagem caso não seja isento
        feedback.innerText = "";
    }

    // --- 3. EXIBIÇÃO DOS RESULTADOS  ---
    const liquido = bruto - inss - irrf;

    // Preenche os campos desativados (disabled)
    document.getElementById('inssResultado').value = `R$ ${inss.toFixed(2)}`;
    document.getElementById('irrfResultado').value = `R$ ${irrf.toFixed(2)}`;

    // Exibe o salário líquido final com Template Strings
    document.getElementById('salarioLiquido').innerText = `R$ ${liquido.toFixed(2)}`;

    // Torna a área de resultado visível
    document.getElementById('areaLiquido').style.display = 'block';
});

// Lógica para o botão Limpar
form.addEventListener('reset', function () {
    document.getElementById('areaLiquido').style.display = 'none';
    document.getElementById('feedbackIR').innerText = "";
});