"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Descritor_1 = __importDefault(require("./Descritor"));
const Empresa_1 = __importDefault(require("./Empresa"));
const Endereco_1 = __importDefault(require("./Endereco"));
const Funcionario_1 = __importDefault(require("./Funcionario"));
const Telefone_1 = __importDefault(require("./Telefone"));
let endereco = new Endereco_1.default(123, 'Av. Paulista', 'Jardim Paulista', 'São Paulo');
let telefone = new Telefone_1.default('011', '9-9999-9999');
let funcionario = new Funcionario_1.default('Goku da Silva Jr.', '123456789', '999.999.999.99', endereco, telefone);
let funcionarios = [funcionario];
let telefones = [telefone];
let empresa = new Empresa_1.default('ABC LTDA', 'Mercado online', '999-999-999-999-99', endereco, funcionarios, telefones);
let descritor = new Descritor_1.default();
console.log(descritor.descrever(empresa));
