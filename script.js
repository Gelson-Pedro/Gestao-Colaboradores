let nome = document.querySelector("#nome");
let email = document.querySelector("#email");
let form = document.querySelector("#form");

function guardar() {
    let lista = JSON.parse(localStorage.getItem('listaUsuarios')) || [];

    let novoUsuario = {
        nome: nome.value,
        email: email.value
    };

    lista.push(novoUsuario);

    localStorage.setItem('listaUsuarios', JSON.stringify(lista));

    alert("Sucesso");
    window.location.href = 'index.html';
}

function consultar() {
    form.innerHTML = `
        <input type="text" id="pesquisa" placeholder="Pesquisar usuário .... ">
        <button class="btn2" onclick="pesquisar()">Pesquisar</button>
    `;
}

function pesquisar() {
    let pesquisa = document.querySelector("#pesquisa");
    let letra = pesquisa.value.trim().toUpperCase();

    let lista = JSON.parse(localStorage.getItem('listaUsuarios')) || [];

    // 🔥 usar FILTER (vários resultados)
    let resultados = lista.filter(usuario =>
        usuario.nome.toUpperCase().includes(letra)
    );

    form.innerHTML = "";

    if (resultados.length > 0) {
        resultados.forEach(usuario => {
            form.innerHTML += `
                <li>Nome: ${usuario.nome}</li>
                <li>Email: ${usuario.email}</li>
                <hr>
            `;
        });

        form.innerHTML += `
            <button class="btn2" onclick="sair()">Sair</button>
            <button class="btn2" onclick="consultar()">Consultar outra vez</button>
        `;
    } else {
        form.innerHTML = `
            <p>Nenhum usuário encontrado com "${letra}"</p>
            <button class="btn2" onclick="sair()">Sair</button>
            <button class="btn2" onclick="consultar()">Consultar outra vez</button>
        `;
    }
}

function sair() {
    window.location.href = 'index.html';
}