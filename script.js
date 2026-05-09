// Atualiza a data
function atualizarData() {
  const dateEl = document.getElementById('current-date');
  const hoje = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  dateEl.textContent = hoje.toLocaleDateString('pt-BR', options);
}

// Navegação suave
function navigateTo(section) {
  document.getElementById(section).scrollIntoView({ behavior: 'smooth' });
}

// Beijo virtual
function showAlert() {
  const hearts = ['❤️', '💕', '💖', '💗', '🌸'];
  const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];
  alert(`${randomHeart} Beijo enviado para a melhor mãe do mundo! ${randomHeart}`);
}

// Enviar mensagem
function enviarMensagem() {
  const msg = document.getElementById('message').value.trim();
  
  if (msg === "") {
    alert("Escreva uma mensagem carinhosa para sua mãe 💕");
    return;
  }
  
  alert("Mensagem enviada com muito amor! 🌷\n\n" + msg);
  document.getElementById('message').value = "";
}

// Inicialização
window.onload = function() {
  atualizarData();
  
  console.log("%c🌸 Feliz Dia das Mães! 🌸", "color: #ff69b4; font-size: 18px; font-weight: bold;");
};
// Copiar carta
function copiarCarta() {
  const carta = document.querySelector("#carta div").innerText;
  navigator.clipboard.writeText(carta).then(() => {
    alert("✅ Carta copiada! Agora é só colar e enviar para ela 💕");
  });
}