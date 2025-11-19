let navBar = document.querySelector('#header');

document.addEventListener("scroll", () => {
  let scrollTop = window.scrollY;
     if(scrollTop > 0){
         navBar.classList.add('rolar');
     } else {
         navBar.classList.remove('rolar');
     }
});

    function scrollToSection() {
      document.getElementById('#vantagens').scrollIntoView({ behavior: 'smooth' });
    }


//Seção Passagens

  const form = document.getElementById('formPassagem');
const tipoRadios = document.getElementsByName('tipo');
const campoVolta = document.getElementById('campoVolta');
const resumo = document.getElementById('resumo');

tipoRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    campoVolta.style.display = radio.value === 'ida-volta' ? 'flex' : 'none';
  });
});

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