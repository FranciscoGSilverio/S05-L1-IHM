// objeto do usuário
const usuario = { nome: "Raphael", matricula: "123456", pendencia: false, acessibilidade: true };

// lista objetos de armários
const armarios = [
  { id: 1, formato: "padrao", status: true, acessivel: false },
  { id: 2, formato: "padrao", status: true, acessivel: false },
  { id: 3, formato: "padrao", status: true, acessivel: false },
  { id: 4, formato: "padrao", status: false, acessivel: true },
  { id: 5, formato: "padrao", status: false, acessivel: true },
  { id: 6, formato: "duplo", status: true, acessivel: true },
  { id: 7, formato: "duplo", status: false, acessivel: true },
  { id: 8, formato: "duplo", status: false, acessivel: true },  
];

function reservarArmario() {
  // obter tipo de armário selecionado pelo usuário no html.
  let tipoSelecionado = document.getElementById("tipoArmario").value;

  // filtrar apenas armários disponíveis e acessíveis para o usuário
  let armariosDisponiveis = armarios.filter(
    a => a.formato === tipoSelecionado && a.status === true && usuario.acessibilidade === a.acessivel
  );

  // caso não exista armário disponível
  if (armariosDisponiveis.length === 0) {
    document.getElementById("resultado").innerText =
      `Olá, ${usuario.nome}! Nenhum armário disponível para o tipo selecionado.`;
    return;
  }

  // sortear um armário disponível
  let armarioSorteado = armariosDisponiveis[Math.floor(Math.random() * armariosDisponiveis.length)];

  // registrar a data/hora de reserva
  let dataReserva = new Date();
  armarioSorteado.dataReserva = dataReserva;

  // calcular a data/hora de entrega (24h depois)
  let dataEntrega = new Date(dataReserva.getTime() + 24 * 60 * 60 * 1000);
  armarioSorteado.dataEntrega = dataEntrega;

  // alterar status do armário
  armarioSorteado.status = false;

  // marcar pendência no usuário
  usuario.pendencia = true;

  // formatar data/hora de entrega para exibir
  let dataEntregaFormatada = dataEntrega.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

  // mensagem para o usuário
  document.getElementById("resultado").innerText =
    `Olá, ${usuario.nome}! O armário ${armarioSorteado.id} foi reservado com sucesso! 
    Entrega das chaves até: ${dataEntregaFormatada}`;

  console.log(usuario);
  console.log(armarios);
}
