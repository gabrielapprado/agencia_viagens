
function calcularPacote(){
    let valorPacote=Number(document.querySelector("#pacotes").value);
    return valorPacote;
}

function calcularAdicionais(){
    let valorAdicionais=0;
    let adicionais=document.querySelectorAll("input[name='adicionais']");
    for(let i=0; i<adicionais.length; i++)
        if(adicionais[i].checked)
            valorAdicionais+=Number(adicionais[i].value);
    return valorAdicionais;
            
}

function calcularCortesia(){
    let valorCortesia=0;
    let cortesia=document.querySelectorAll("input[name='cortesia']");
    for(let i=0; i<cortesia.length; i++)
        if(cortesia[i].checked)
            valorCortesia=Number(cortesia[i].value);
    return valorCortesia;
}
function calcularDesc(){
    let valorTotal=calcularPacote()+ calcularAdicionais() + calcularCortesia();
    let desconto=0;
    let cupom=document.getElementById("cupom").value;
    
    if(cupom=="CUPOM10"){
        desconto=valorTotal*0.1;
    }else{
        desconto=0;
    }

    return desconto;
}
function pegarAdcionais(){
    let listaAdicionais=document.querySelectorAll("input[name='adicionais']");
    let nomeAdicionais=""

    if(listaAdicionais[0].checked)
        nomeAdicionais+="Translado ";
    if(listaAdicionais[1].checked)
        nomeAdicionais+="Passeio Turístico ";
    if(listaAdicionais[2].checked)
        nomeAdicionais+="Visita Guiada";
    if(nomeAdicionais == "")
        nomeAdicionais = "Nenhum adicional selecionado";
    return nomeAdicionais;
}

function pegarCortesia(){
    let listaCortesia=document.querySelectorAll("input[name='cortesia']");
    let cortesiaEscolhida="Nenhuma";
    if(listaCortesia[0].checked)
        cortesiaEscolhida="Não desejo cortesia";
    if(listaCortesia[1].checked)
        cortesiaEscolhida="Jantar Especial"
    if(listaCortesia[2].checked)
        cortesiaEscolhida="Almoço Completo"
    if(listaCortesia[3].checked)
        cortesiaEscolhida="Viagem a Trem"
    return cortesiaEscolhida;
}

document.getElementById("formViagem").addEventListener('submit', function(event){

    event.preventDefault();

    if(document.querySelector("#pacotes").value === "0"){
        alert("Por favor, selecione um pacote antes de continuar.");
        return;
    }
    
    let valorTotal=calcularPacote()+ calcularAdicionais() + calcularCortesia();
    let valorDescontado=calcularDesc();
    let novoTotal=valorTotal-valorDescontado;
    let nome=document.getElementById("nome").value;
    let email=document.getElementById("email").value;
    let telefone=document.getElementById("telefone").value;
    let destino=document.querySelector("#pacotes option:checked").text;
    let listaAdicionais=pegarAdcionais();
    let cortesia=pegarCortesia();
    document.getElementById("resultado").innerHTML = `
<div class="card mt-4 shadow p-4">

    <h2 class="text-center mb-4">
        Resumo da Reserva ✈️
    </h2>

    <p><strong>Nome:</strong> ${nome}</p>

    <p><strong>E-mail:</strong> ${email}</p>

    <p><strong>Telefone:</strong> ${telefone}</p>

    <p><strong>Destino:</strong> ${destino}</p>

    <hr>

    <p><strong>Adicionais:</strong> ${listaAdicionais}</p>

    <p><strong>Cortesia:</strong> ${cortesia}</p>

    <hr>

    <p><strong>Subtotal:</strong> 
    R$ ${valorTotal}</p>

    <p class="text-success">
    <strong>Desconto:</strong> 
    R$ ${valorDescontado}</p>

    <h3 class="mt-4 text-center">
        TOTAL: R$ ${novoTotal}
    </h3>

</div>
`;
    document.getElementById("btnFinalizar").style.display="inline-block";
})

document.getElementById("btnFinalizar").addEventListener('click', function(){
    let nome=document.getElementById("nome").value;
    let mensagem=window.alert("Obrigada pela preferência " + nome + "." +" Estamos preparando sua próxima aventura.")
    document.getElementById("formViagem").reset();
})