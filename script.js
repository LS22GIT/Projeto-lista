let tarefas = []

function adicionarTarefa() {
  let mensagem = document.getElementById("mensagem")
  let inputTarefa = document.getElementById("inputTarefa")
  let tarefa = inputTarefa.value.trim()
  
  if (tarefa==""){
    let erro = mensagem.textContent = "Você escreveu nada, é o que sobra pro betinha!!"
    mensagem.style.color= "red"
  }
  else{
    let certo = mensagem.textContent= "Tarefa adicionada"
    mensagem.style.color= "green"

    tarefas.push(tarefa)
    renderizar(tarefa)
    console.log(tarefas)
    verificar()
  }
  inputTarefa.value=""
}

function renderizar(tarefa) {
    const listaTarefas = document.getElementById("listaTarefas")
    listaTarefas.innerHTML=""

    for(let i=0;i<tarefas.length;i++){
    let adTarefa = document.createElement("li")
    adTarefa.textContent = tarefas[i]

    let botaoRemover = document.createElement("button")
    botaoRemover.className= "remover"
    botaoRemover.textContent= "remover"
    botaoRemover.onclick = () => removerTarefa(i)

    adTarefa.appendChild(botaoRemover)
    listaTarefas.appendChild(adTarefa)
    let botaoEditar = document.createElement("button")
    botaoEditar.className = "editar"
    botaoEditar.textContent = "editar"

    adTarefa.appendChild(botaoEditar)
    listaTarefas.appendChild(adTarefa)
    botaoEditar.onclick = () => editarTarefa(i)

    let removerTudo = document.getElementById("")
    }
}
    function removerTarefa(i) {
  tarefas.splice(i, 1)
  mensagem.textContent = "Tarefa removida"
  mensagem.style.color = "black"
  renderizar()
}

function editarTarefa(i){
  let tarefaEditada = prompt("edite a tarefa:")
  if (tarefaEditada.trim() !== ""){
    tarefas[i] = tarefaEditada
    mensagem.textContent= "Tarefa editada"
    mensagem.style.color = "black"
    renderizar()
  }
}
function limparLista(){
    tarefas.length = 0
    mensagem.textContent = "Lista removida"
    mensagem.style.color = "black"
    renderizar(tarefas)
    limpar.style.display = "none"
  }
let limpar = document.getElementById("limpar")

function verificar(){
if (tarefas.length < 0){
  
  limpar.style.display = "none"
}
else{
  limpar.style.display = "inline"
}
}
