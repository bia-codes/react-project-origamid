// Faça um fetch (POST) para a API abaixo
// Para a criação ser aceita é necessário enviar dodos de:
// nome, email, senha, cep, rua, numero, bairro, cidade e estado

// Essa é a função utilizado para realizar o POST
// fetch('https://ranekapi.origamid.dev/json/api/usuario', {
//   method: 'POST',
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   // form é o objeto com os dados do formulário
//   body: JSON.stringify(form),
// });

// Mostre uma mensagem na tela, caso a resposta da API seja positiva

import React, { useState } from "react";

const App7 = () => {
    const [form, setForm] = useState ({
        nome: '',
        email: '',
        senha: '',
        cep: '',
        rua: '',
        numero: '',
        bairro: '',
        cidade: '',
        estado: ''
    })

    const [response, setResponse] = useState(null);

    function handleSubmit(event) {
        event.preventDefault();
        fetch('https://ranekapi.origamid.dev/json/api/usuario', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
        }).then((response) => {
        setResponse(response);
        });
    }

    function handleChange({ target }) {
        const { id, value } = target;
        setForm({ ...form, [id]: value });
    }

    return <form onSubmit={handleSubmit}>
            <label htmlFor="nome">Nome: </label>
            <input type="text" value={form.nome} id="nome" onChange={handleChange} />

            <label htmlFor="email">Email: </label>
            <input type="email" value={form.email} id="email" onChange={handleChange} />

            <label htmlFor="senha">Senha: </label>
            <input type="password" value={form.senha} id="senha" onChange={handleChange} />

            <label htmlFor="cep">Cep: </label>
            <input type="text" value={form.cep} id="cep" onChange={handleChange} />

            <label htmlFor="rua">Rua: </label>
            <input type="text" value={form.rua} id="rua" onChange={handleChange} />
            
            <label htmlFor="numero">Número: </label>
            <input type="text" value={form.numero} id="numero" onChange={handleChange} />

            <label htmlFor="bairro">Bairro: </label>
            <input type="text" value={form.bairro} id="bairro" onChange={handleChange} />

            <label htmlFor="cidade">Cidade: </label>
            <input type="text" value={form.cidade} id="cidade" onChange={handleChange} />

            <label htmlFor="estado">Estado: </label>
            <input type="text" value={form.estado} id="estado" onChange={handleChange} />

            <button>Enviar</button>
            {response && response.ok && <p>Formulário enviado com sucesso</p>}
        </form>
    
}

export default App7;