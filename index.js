import readline from 'readline-sync';
import { Pessoa } from './Pessoa.js';

console.log("=== SISTEMA DE CADASTRO ===\n");

const ObjPessoa = new Pessoa();
const Pessoa2 = new Pessoa();

ObjPessoa.id = readline.questionInt("DIgite o ID da pessoa: ");
ObjPessoa.nome = readline.question("DIgte o seu nome: ");
ObjPessoa.endereco = readline.question("DIgite o seu endereco: ");
ObjPessoa.profissao = readline.question("DIgite o seu profissao: ");

console.log("\nProcessando regras de negócios...");
ObjPessoa.exibirRelatorio();

Pessoa2.id = readline.questionInt("DIgite o ID da pessoa: ");
Pessoa2.nome = readline.question("DIgte o seu nome: ");
Pessoa2.endereco = readline.question("DIgite o seu endereco: ");
Pessoa2.profissao = readline.question("DIgite o seu profissao: ");

console.log("\nProcessando regras de negócios...");
Pessoa2.exibirRelatorio();