document.getElementById("botaoEnviar").addEventListener("click", validaFormulario)
function validaFormulario(){
    if(document.getElementById("nome").value != "" && document.getElementById("email").value != "" && document.getElementById("telefone").value != ""){
    alert("Pronto! Você receberá as novidades por email.")
    }else{
        alert("Por favor, preencha todos os campos.")
    }
}

/* botão voltar ao topo */
const meuBotao = document.getElementById("btnVoltarTopo");
window.onscroll = function() {
  funcaoScroll();
};
function funcaoScroll() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    meuBotao.style.display = "block";
  } else {
    meuBotao.style.display = "none";
  }
}
meuBotao.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});