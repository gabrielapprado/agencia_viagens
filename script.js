
function calcularPacote(){
    let valorPacote=Number(document.querySelector("#pacotes").value);
    return valorPacote;
}

function calcularAdicionais(){
    let valorAdicionais=0;
    let adicionais=document.querySelectorAll("input[name='adicionais']");
    for(i=0; i<adicionais.length; i++)
        if(adicionais[i].checked)
            valorAdicionais+=Number(adicionais[i].value);
    return valorAdicionais;
            
}

function calcularCortesia(){
    let valorCortesia=0;
    let cortesia=document.querySelectorAll("input[name='cortesia']");
    for(i=0; i<cortesia.length; i++)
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
    let cortesiaEscolhida="";
    if(listaCortesia[0].checked)
        cortesiaEscolhida="Não desejo cortesia";
    if(listaCortesia[1].checked)
        cortesiaEscolhida="Jantar Especial"
    if(listaCortesia[2].checked)
        cortesiaEscolhida="Almoço Completo"
    else
        cortesiaEscolhida="Viagem a Trem"
    return cortesiaEscolhida;
}

document.getElementById("calcularCompra").addEventListener('click',function(){
    let valorTotal=calcularPacote()+ calcularAdicionais() + calcularCortesia();
    let valorDescontado=calcularDesc();
    let novoTotal=valorTotal-valorDescontado;
    let nome=document.getElementById("nome").value;
    let email=document.getElementById("email").value;
    let telefone=document.getElementById("telefone").value;
    let destino=document.querySelector("#pacotes option:checked").text;
    let listaAdicionais=pegarAdcionais();
    let cortesia=pegarCortesia();
    document.getElementById("resultado").innerHTML=`Resumo da Reserva <br> Nome: ${nome} <br> E-mail: ${email} 
    <br> Telefone: ${telefone} <br> Destino: ${destino} <br> Adicionais: ${listaAdicionais} <br> Cortesia: ${cortesia} 
    <br> Subtotal: ${valorTotal} <br> Desconto: ${valorDescontado} <br> TOTAL: ${novoTotal}`;
})

