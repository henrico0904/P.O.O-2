class NaveEspacial {
    //atributos (default - automático)
    #estaVoando;

    //métodos
    constructor(nome) {
        this.nome = nome;
        this.#estaVoando = false;
    }
    voar() {
        this.#estaVoando = true;
        return `${this.nome} está voando pelo espaço!`;
    }
    pousar() {
        this.#estaVoando = false;
    }
    receberInfo() {
        return this.#estaVoando ? `Sim` : `Não`;
    }
}

//criando classe NaveJedi
class NaveJedi extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} ativou o hiperespaço sob o comando do mestre ${this.mestre}`;
    }
}

class NaveSith extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} entrou no hiperespaço sob o comando do Lorde ${this.mestre}`;
    }
}

//Criando instância da classe NaveEspacial - Objeto
const minhaNave = new NaveEspacial('StarHawke');
const minhaNaveJedi = new NaveJedi('X-Wing', 'ObiWan');
const minhaNaveSith = new NaveSith('Tie-Fighter', 'Darth Vader')

console.log(minhaNave.voar());
console.log(minhaNaveJedi.voar());
console.log(minhaNaveSith.voar());  q
console.log(minhaNaveJedi.ativarHiperespaco())
console.log(minhaNaveSith.ativarHiperespaco())

