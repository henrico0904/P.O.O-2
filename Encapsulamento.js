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
        return this.#estaVoando ? `Sim` : `Não`
    }
}

//Criando instância da classe NaveEspacial - Objeto
const minhaNave = new NaveEspacial('X-Wing');

console.log(minhaNave);

console.log(minhaNave.voar())

console.log(`Está voando? ${minhaNave.receberInfo() === 'Sim' ? 'Decolagem Autorizada' : 'Em Solo'}`)

minhaNave.pousar();
console.log(`Esta Voando? ${minhaNave.receberInfo()}`)

