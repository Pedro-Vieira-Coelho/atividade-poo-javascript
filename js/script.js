/* Exercicio 1 - Sistema de Funcionarios */

class Funcionario {
  #salario;

  constructor(nome, cargo, salario) {
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario;
  }

  apresentar() {
    return `Nome: ${this.nome} | Cargo: ${this.cargo}`;
  }

  calcularBonus() {
    return this.#salario * 0.1;
  }

  verSalario() {
    return this.#salario;
  }

  aumentarSalario(valor) {
    if (valor > 0) {
      this.#salario += valor;
      return 'Salário aumentado com sucesso!';
    } else {
      return 'Valor invalido!';
    }
  }
}

class Desenvolvedor extends Funcionario {
  constructor(nome, cargo, salario, linguagem) {
    super(nome, cargo, salario);
    this.linguagem = linguagem;
  }

  calcularBonus() {
    return this.verSalario() * 0.15;
  }

  apresentar() {
    return `${super.apresentar()} | Linguagem: ${this.linguagem}`;
  }
}

class Designer extends Funcionario {
  constructor(nome, cargo, salario, ferramenta) {
    super(nome, cargo, salario);
    this.ferramenta = ferramenta;
  }

  calcularBonus() {
    return this.verSalario() * 0.12;
  }

  apresentar() {
    return `${super.apresentar()} | Ferramenta: ${this.ferramenta}`;
  }
}

const desenvolvedor = new Desenvolvedor(
  'Pedro',
  'Desenvolvedor',
  10000,
  'Python',
);

const designer = new Designer('Maria', 'Designer', 4200, 'Figma');

console.log(desenvolvedor.apresentar());
console.log('Salário: R$ ' + desenvolvedor.verSalario());
console.log('Bônus: R$ ' + desenvolvedor.calcularBonus());

alert(`Funcionário cadastrado!

${desenvolvedor.apresentar()}
Salário: R$ ${desenvolvedor.verSalario()}
Bônus: R$ ${desenvolvedor.calcularBonus()}`);

console.log(designer.apresentar());
console.log('Salário: R$ ' + designer.verSalario());
console.log('Bônus: R$ ' + designer.calcularBonus());

alert(`Funcionário cadastrado!

${designer.apresentar()}

Salário: R$ ${designer.verSalario()}
Bônus: R$ ${designer.calcularBonus()}`);

/* Exercicio 2 - Sistema de Locadora */

class Veiculo {
  #diaria;

  constructor(marca, modelo, diaria) {
    this.marca = marca;
    this.modelo = modelo;
    this.#diaria = diaria;
  }

  descricao() {
    return `Marca: ${this.marca} | Modelo: ${this.modelo}`;
  }

  calcularAluguel(dias) {
    return this.#diaria * dias;
  }

  getDiaria() {
    return this.#diaria;
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }

  descricao() {
    return `${super.descricao()} | Portas: ${this.portas}`;
  }

  calcularAluguel(dias) {
    return (this.getDiaria() + 35) * dias;
  }
}

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }

  descricao() {
    return `${super.descricao()} | Cilindradas: ${this.cilindradas}`;
  }

  calcularAluguel(dias) {
    return (this.getDiaria() + 12) * dias;
  }
}

class Locadora {
  constructor() {
    this.veiculos = [];
  }

  adicionarVeiculo(veiculo) {
    this.veiculos.push(veiculo);
  }

  listarVeiculos() {
    this.veiculos.forEach((veiculo) => {
      console.log(veiculo.descricao());
      alert(veiculo.descricao());
    });
  }

  calcularTotal(dias) {
    let total = 0;

    this.veiculos.forEach((veiculo) => {
      total += veiculo.calcularAluguel(dias);
    });

    return total;
  }

  removerVeiculo(modelo) {
    let novaLista = [];

    for (let i = 0; i < this.veiculos.length; i++) {
      if (this.veiculos[i].modelo !== modelo) {
        novaLista.push(this.veiculos[i]);
      }
    }

    this.veiculos = novaLista;
  }
}

const carro = new Carro('BYD', 'Dolphin Mini', 215, 4);

const moto = new Moto('Honda', 'Pop 110i', 58, 110);

const locadora = new Locadora();

locadora.adicionarVeiculo(carro);
locadora.adicionarVeiculo(moto);

locadora.listarVeiculos();

console.log('Aluguel do carro por 3 dias: R$ ' + carro.calcularAluguel(3));
alert(`Aluguel do carro por 3 dias: R$ ${carro.calcularAluguel(3)}`);

console.log('Aluguel da moto por 3 dias: R$ ' + moto.calcularAluguel(3));
alert(`Aluguel da moto por 3 dias: R$ ${moto.calcularAluguel(3)}`);

console.log('Total da locadora por 3 dias: R$ ' + locadora.calcularTotal(3));
alert(`Total da locadora por 3 dias: R$ ${locadora.calcularTotal(3)}`);

locadora.removerVeiculo('Pop 110i');

alert('Veículo removido com sucesso!');

console.log('Lista de veículos após a remoção:');
locadora.listarVeiculos();
