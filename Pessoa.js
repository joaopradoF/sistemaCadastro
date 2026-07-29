export class Pessoa {
    id;
    nome;
    endereco;
    profissao;

    exibirRelatorio() {
        console.log(`\n--- Cadastro de usuário ---`);
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Endereço: ${this.endereco}`);
        console.log(`Profissão: ${this.profissao}`);
        console.log(`----------------------------\n`);
    }
}