const meu_modulo = require("modulo_cadastro")

const main = ()=>{
    let cliente1 = new meu_modulo.CadastrarCliente("Daniel",new meu_modulo.CadastrarEndereco("SP","Cacapava","Rua 87",132),"12345123")
    let cliente2 = new meu_modulo.CadastrarCliente("Vinicius",new meu_modulo.CadastrarEndereco("SP","Santos","Rua 72",132),"781239123")
    let cliente3 = new meu_modulo.CadastrarCliente("Henry",new meu_modulo.CadastrarEndereco("SP","Osasco","Rua 7",132),"99080808")
    let cliente4 = new meu_modulo.CadastrarCliente("Miguel",new meu_modulo.CadastrarEndereco("SP","Sao Paulo","Rua 7",132),"3125123")
    let cliente5 = new meu_modulo.CadastrarCliente("Serpa",new meu_modulo.CadastrarEndereco("SP","Jacarei","Rua ABC",132),"98127331")

    let empresa1 = new meu_modulo.CadastrarEmpresa("NerverMind","Coco-Colo","1234567",new meu_modulo.CadastrarEndereco("SP","Sao Paulo","Rua1",123))

    cliente1.telefones.add(new meu_modulo.CadastrarTelefone(12, 12312312))
    cliente2.telefones.add(new meu_modulo.CadastrarTelefone(11, 41231512))
    cliente3.telefones.add(new meu_modulo.CadastrarTelefone(13, 51236123))
    cliente4.telefones.add(new meu_modulo.CadastrarTelefone(14, 87654321))
    cliente5.telefones.add(new meu_modulo.CadastrarTelefone(42, 12734785))
    cliente1.telefones.add(new meu_modulo.CadastrarTelefone(12, 12312312))
    cliente2.telefones.add(new meu_modulo.CadastrarTelefone(11, 41231512))
    cliente3.telefones.add(new meu_modulo.CadastrarTelefone(13, 51236123))
    cliente4.telefones.add(new meu_modulo.CadastrarTelefone(14, 87654321))
    cliente5.telefones.add(new meu_modulo.CadastrarTelefone(42, 12734785))
    
    empresa1.telefones.add(new meu_modulo.CadastrarTelefone(12,99999999))
    empresa1.telefones.add(new meu_modulo.CadastrarTelefone(11,98989898))
    
    empresa1.clientes.add(cliente1)
    empresa1.clientes.add(cliente2)
    empresa1.clientes.add(cliente3)
    empresa1.clientes.add(cliente4)
    empresa1.clientes.add(cliente5)

    console.log(empresa1.detalhe)
}
main()