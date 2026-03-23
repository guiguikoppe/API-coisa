// Importar a conexão com o banco de dados
const db = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os produtos do banco
// RETORNO: Promise que resolve com array de produtos
// ============================================================
function listarTodos() {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM coisa';
    3
    db.all(sql, [], (erro, linhas) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linhas);
      }
    });
  });
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca um produto específico pelo ID
// PARÂMETRO: id (número) - identificador do produto
// RETORNO: Promise que resolve com o produto ou undefined
// ============================================================
function buscarPorId(id) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM produtos WHERE id = ?';
    
    db.get(sql, [id], (erro, linha) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linha);
      }
    });
  });
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo produto no banco
// PARÂMETRO: dados (objeto) - contém nomec, tipoc, valor, dtcoisa, qtdc
// RETORNO: Promise que resolve com o produto criado (com ID)
// ============================================================
function criar(dados) {
  return new Promise((resolve, reject) => {
    const { nomec, tipoc, valor, dtcoisa, qtdc } = dados;
    
    const sql = `
      INSERT INTO produtos (nomec, tipoc, valor, dtcoisa, qtdc)
      VALUES (?, ?, ?, ?, ?)
    `;
    
    db.run(sql, [nomec, tipoc, valor, dtcoisa, qtdc], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        resolve({
          id: this.lastID,
          nomec,
          tipoc,
          valor,
          dtcoisa,
          qtdc
        });
      }
    });
  });
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um produto
// PARÂMETROS:
//   - id (número): identificador do produto
//   - dados (objeto): novos dados
// RETORNO: Promise com produto atualizado ou null
// ============================================================
function atualizar(id, dados) {
  return new Promise((resolve, reject) => {
    const { nomec, tipoc, valor, dtcoisa, qtdc } = dados;
    
    const sql = `
      UPDATE produtos 
      SET nomec = ?, tipoc = ?, valor = ?, dtcoisa = ?, qtdc = ?
      WHERE id = ?
    `;
    
    db.run(sql, [nomec, tipoc, valor, dtcoisa, qtdc, id], function(erro) {
      if (erro) {
        reject(erro);
      } else if (this.changes === 0) {
        resolve(null);
      } else {
        resolve({
          id,
          nomec,
          tipoc,
          valor,
          dtcoisa,
          qtdc
        });
      }
    });
  });
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um produto do banco
// PARÂMETRO: id (número) - identificador do produto
// RETORNO: Promise com true (sucesso) ou false (não encontrado)
// ============================================================
function deletar(id) {
  return new Promise((resolve, reject) => {
    const sql = 'DELETE FROM produtos WHERE id = ?';
    
    db.run(sql, [id], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        resolve(this.changes > 0);
      }
    });
  });
}

// ============================================================
// FUNÇÃO: buscarPorTipo
// DESCRIÇÃO: Filtra produtos por tipo
// PARÂMETRO: tipo (string)
// RETORNO: Promise com array de produtos
// ============================================================
function buscarPorTipo(tipo) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM produtos WHERE tipoc LIKE ?';
    
    db.all(sql, [`%${tipo}%`], (erro, linhas) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linhas);
      }
    });
  });
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorTipo
};