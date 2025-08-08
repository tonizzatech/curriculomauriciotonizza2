// preencher.js - Este arquivo lê os dados e preenche o site.
// NÃO É NECESSÁRIO EDITAR ESTE ARQUIVO DURANTE A OFICINA.

document.addEventListener('DOMContentLoaded', function() {
    
    // --- PREENCHE A LOGO ESEÇÃO DE INTRODUÇÃO ---
    document.getElementById('logo-texto').innerText = curriculo.logo_texto; // <-- ADICIONE ESTA LINHA
    document.getElementById('foto-perfil').src = curriculo.foto_perfil;
    document.getElementById('foto-perfil').src = curriculo.foto_perfil;
    document.getElementById('nome').innerText = curriculo.nome;
    document.getElementById('cargo').innerText = curriculo.cargo;
    document.getElementById('localizacao').innerText = curriculo.localizacao;

    // --- PREENCHE A SEÇÃO DE EXPERIÊNCIA ---
    document.getElementById('resumo-experiencia').innerText = curriculo.resumo_experiencia;
    const listaExperiencias = document.getElementById('lista-experiencias');
    curriculo.experiencias.forEach(exp => {
        const div = document.createElement('div');
        div.className = 'projeto';
        div.innerHTML = `
            <span class="projeto-ano">${exp.ano}</span>
            <h3 class="projeto-titulo">${exp.titulo}</h3>
            <span class="projeto-titulo">${exp.cargo}</span>
            <p class="projeto-texto">${exp.descricao}</p>
            <ul class="projeto-habilidades">
                ${exp.habilidades.map(h => `<li>${h}</li>`).join('')}
            </ul>
        `;
        listaExperiencias.appendChild(div);
    });

    // --- PREENCHE A SEÇÃO DE FORMAÇÃO ---
    document.getElementById('resumo-formacao').innerText = curriculo.resumo_formacao;
    const listaFormacoes = document.getElementById('lista-formacoes');
    curriculo.formacoes.forEach(form => {
        const li = document.createElement('li');
        li.className = 'estudo';
        li.innerHTML = `
            <span class="estudo-tipo">${form.tipo}</span>
            <h3 class="estudo-curso">${form.curso}</h3>
            <span class="estudo-instituicao">${form.instituicao}</span>
        `;
        listaFormacoes.appendChild(li);
    });

    const listaCursosExtras = document.getElementById('lista-cursos-extras');
    curriculo.cursos_extras.forEach(curso => {
        const li = document.createElement('li');
        li.innerHTML = `${curso.nome} <span>${curso.horas}</span>`;
        listaCursosExtras.appendChild(li);
    });

    const listaIdiomas = document.getElementById('lista-idiomas');
    curriculo.idiomas.forEach(idioma => {
        const li = document.createElement('li');
        li.innerHTML = `${idioma.nome} <span>/ ${idioma.nivel}</span>`;
        listaIdiomas.appendChild(li);
    });

    // --- PREENCHE O RODAPÉ ---
    document.getElementById('footer-texto').innerText = curriculo.footer_texto;

    const listaContato = document.getElementById('lista-contato');
    listaContato.innerHTML = `
        <li><a href="mailto:${curriculo.contato_email}">${curriculo.contato_email}</a></li>
        <li><a href="tel:${curriculo.contato_telefone.replace(/\D/g,'')}">${curriculo.contato_telefone}</a></li>
    `;

    document.getElementById('link-youtube').href = curriculo.contato_youtube;
    document.getElementById('link-github').href = curriculo.contato_github;
    document.getElementById('link-instagram').href = curriculo.contato_instagram;
    document.getElementById('copyright-texto').innerText = curriculo.copyright_texto;


});