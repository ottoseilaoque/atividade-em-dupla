document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById('btn-cadastro');

  btn.addEventListener("click", async (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    if (!nome || !email || !senha) {
      document.getElementById('msg').innerText = "Por favor, preencha todos os campos.";
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha })
      });

      const data = await response.json();

      document.getElementById('msg').innerText = data.message || data.error || "Resposta inesperada do servidor.";
      window.location.href = "../public/principal.html"
    } catch (err) {
      document.getElementById('msg').innerText = `Erro no cadastro: ${err.message}`;
    }
  });
});
