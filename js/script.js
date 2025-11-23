let navBar = document.querySelector('#header');

document.addEventListener("scroll", () => {
  let scrollTop = window.scrollY;
  if (scrollTop > 0) {
    navBar.classList.add('rolar');
  } else {
    navBar.classList.remove('rolar');
  }
});


function scrollToSection() {
  document.getElementById('vantagens').scrollIntoView({ behavior: 'smooth' });
}


const hamburguer = document.querySelector('.hamburguer');
const menuMobile = document.querySelector('.menu-mobile');
const menuOverlay = document.querySelector('.menu-overlay');

hamburguer.addEventListener('click', () => {
  menuMobile.classList.toggle('abrir');
  menuOverlay.classList.toggle('mostrar');
});

menuOverlay.addEventListener('click', () => {
  menuMobile.classList.remove('abrir');
  menuOverlay.classList.remove('mostrar');
});


const form = document.getElementById('formPassagem');
const tipoRadios = document.getElementsByName('tipo');
const campoVolta = document.getElementById('campoVolta');
const resumo = document.getElementById('resumo');

// Mostrar/esconder data de volta
tipoRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    campoVolta.style.display = radio.value === 'ida-volta' ? 'flex' : 'none';
  });
});

// Resumo
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const pais = document.getElementById('pais').value;
  const tipo = document.querySelector('input[name="tipo"]:checked').value;
  const dataIda = document.getElementById('dataIda').value;
  const dataVolta = document.getElementById('dataVolta').value;

  let resumoHTML = `
    <h4>Resumo da Passagem</h4>
    <p><strong>Destino:</strong> ${pais}</p>
    <p><strong>Tipo:</strong> ${tipo === 'ida' ? 'Somente ida' : 'Ida e volta'}</p>
    <p><strong>Data de ida:</strong> ${dataIda}</p>
  `;

  if (tipo === 'ida-volta') {
    resumoHTML += `<p><strong>Data de volta:</strong> ${dataVolta}</p>`;
  }

  resumo.innerHTML = resumoHTML;
  resumo.style.display = 'block';
});
