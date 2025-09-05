class Client {
    #cpf
    constructor(nome,endereco,cpf){
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf       
    };
    get CPF(){
        return this.#cpf;
    };
    get upperName(){
        return this.nome.toUpperCase()
    }
    get lowerName(){
        return this.nome.toLowerCase()
    }
    get detalhe(){
        var string ="Nome:"+this.nome+"\n"+"Estado:"+this.endereco.estado+" cidade:"+this.endereco.cidade+" rua:"+this.endereco.rua+ " numero:"+this.endereco.numero+"\n"
        for(let telefone of this.telefones){
            string+="ddd: "+telefone.ddd+" numero: "+telefone.numero+"\n"
        }
        return string
    }
}   
class Telefone{
    constructor(ddd, numero){
        this.ddd = ddd.toString()
        this.numero = numero.toString()
    }
}
class Endereco{
    constructor(estado, cidade, rua, numero){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }
    get upperEstado(){
        return this.estado.toUpperCase()
    }
    get upperCidade(){
        return this.cidade.toUpperCase()
    }
    get upperRua(){
        return this.rua.toUpperCase()
    }
    get lowerEstado(){
        return this.estado.toLowerCase()
    }
    get lowerCidade(){
        return this.estado.toLowerCase()
    }
    get lowerRua(){
        return this.rua.toLowerCase()
    }
}

class Empresa{
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.endereco = endereco
        this.nomeFantasia= nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }
    get CNPJ(){
        return this.#cnpj
    }
    get upperNome(){
        return this.nomeFantasia.toUpperCase()
    }
    get upperRazao(){
        return this.razaoSocial.toUpperCase()
    }
    get lowerNome(){
        return this.nomeFantasia.toLowerCase()
    }
    get lowerRazao(){
        return this.razaoSocial.toLowerCase()
    }
    get detalhe(){
        let resposta = "Razão Social:"+this.razaoSocial+"\n"+"Nome Fantasia:"+this.nomeFantasia+"\n"+"------------------"+"\n"
                for(let cliente of this.clientes){
                    resposta+=cliente.detalhe+"\n"
                }
        return resposta
    }
}


exports.CadastrarEmpresa = Empresa
exports.CadastrarCliente=  Client
exports.CadastrarTelefone = Telefone
exports.CadastrarEndereco = Endereco