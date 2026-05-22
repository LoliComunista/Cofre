class Cofrinho {
    constructor() {
        this.moedas = [];
    }

    adicionarMoeda(valor) {
        this.moedas.push(valor);
    }

    limparCofrinho() {
        this.moedas = [];
    }

    getSaldo() {
        return this.moedas.reduce((total, moeda) => total + moeda, 0);
    }
}
