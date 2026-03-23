const coisaModel = require('../models/coisaModel');

async function listarTodos(req, res) {
  try {
    const produtos = await coisaModel.listarTodos();
    res.status(200).json(produtos);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar produtos', 
      erro: erro.message 
    });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    
    const produto = await coisaModel.buscarPorId(id);
    if (produto) {
      res.status(200).json(produto);
    } else {
      res.status(404).json({ mensagem: `Produto ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar produto',
      erro: erro.message 
    });
  }
}

async function criar(req, res) {
  try {
    const { nomec, tipoc, valor, dtcoisa, qtdc } = req.body;
    
    if (!nomec || !tipoc || !valor || !dtcoisa || !qtdc) {
      return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
    }
    
    if (parseFloat(valor) <= 0) {
      return res.status(400).json({ mensagem: 'O valor deve ser maior que zero' });
    }
    
    if (parseInt(qtdc) < 0) {
      return res.status(400).json({ mensagem: 'A quantidade não pode ser negativa' });
    }
    
    const novoProduto = await coisaModel.criar({ nomec, tipoc, valor, dtcoisa, qtdc });
    res.status(201).json(novoProduto);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar produto',
      erro: erro.message 
    });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomec, tipoc, valor, dtcoisa, qtdc } = req.body;
    
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    
    if (!nomec || !tipoc || !valor || !dtcoisa || !qtdc) {
      return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
    }
    
    const produtoAtualizado = await coisaModel.atualizar(id, { nomec, tipoc, valor, dtcoisa, qtdc });
    
    if (produtoAtualizado) {
      res.status(200).json(produtoAtualizado);
    } else {
      res.status(404).json({ mensagem: `Produto ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar produto',
      erro: erro.message 
    });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    
    const deletado = await coisaModel.deletar(id);
    
    if (deletado) {
      res.status(200).json({ mensagem: `Produto ${id} removido com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Produto ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar produto',
      erro: erro.message 
    });
  }
}

async function buscarPorTipo(req, res) {
  try {
    const { tipo } = req.params;
    const produtos = await coisaModel.buscarPorTipo(tipo);
    res.status(200).json(produtos);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar produtos por tipo',
      erro: erro.message 
    });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorTipo
};