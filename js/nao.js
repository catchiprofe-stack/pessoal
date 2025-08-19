const params = new URLSearchParams(location.search);
const nome = params.get('nome') || 'Professor(a) querido(a)';
const foto = params.get('foto') || '';

document.getElementById('nomeProf').textContent = nome;
const img = document.getElementById('fotoProf');
img.src = foto ? `img/professores/${foto}` : 'img/professores/prof-ana.jpg';
img.alt = `Foto de ${nome}`;
