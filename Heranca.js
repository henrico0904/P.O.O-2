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
class NaveJedi extends NaveEspacial{
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} ativou o hiperespaço sob o comando do mestre ${this.mestre}`
    }
}

//Criando instância da classe NaveEspacial - Objeto
const minhaNave = new NaveEspacial('X-Wing');
const minhaNaveJedi = new NaveJedi('Destroyer', 'Darth Vader')

console.log(minhaNave);
console.log(minhaNaveJedi.ativarHiperespaco());
