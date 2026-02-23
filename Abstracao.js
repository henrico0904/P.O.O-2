class NaveEspacial {
    //atributos (default - automático)

    //métodos
    constructor(nome) {
        this.nome = nome;
        this.estaVoando = false;
    }
    voar() {
        this.estaVoando = true;
        return `${this.nome} está voando pelo espaço!`;
    }
    pousar() {
        this.estaVoando = false;
    }
}

//Criando instância da classe NaveEspacial - Objeto
const minhaNave = new NaveEspacial("X-Wing")

console.log(minhaNave)
console.log('------------------');
console.log(minhaNave.voar())
console.log(`Está voando? ${minhaNave.estaVoando? "Sim" : "Não"}`)
console.log('------------------');
minhaNave.pousar()
console.log(`Está voando? ${minhaNave.estaVoando? "Sim" : "Não"}`)
