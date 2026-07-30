// 1

// A biblioteca global já existe com dados iniciais
// Não precisa declarar! Use diretamente.

function emprestarLivro(titulo) {
  // Implemente aqui
  // Encontre o livro, verifique se está disponível, marque como emprestado
  // Retorne true se conseguiu, false caso contrário
  for (let i = 0; i < biblioteca.length; i++) {
    if (biblioteca[i].titulo.includes(titulo)) {
      if (biblioteca[i].emprestado) {
        biblioteca[i].emprestado = true;
        return false;
      } else {
        return true;
      }
    }
  }
  return false;
}

function devolverLivro(titulo) {
  // Implemente aqui
  // Encontre o livro, verifique se está emprestado, marque como disponível
  // Retorne true se conseguiu, false caso contrário
  for (let i = 0; i < biblioteca.length; i++) {
    if (biblioteca[i].titulo.includes(titulo)) {
      if (biblioteca[i].emprestado) {
        biblioteca[i].emprestado = false;
        return true;
      } else {
        return false;
      }
    }
  }
  return false;
}

function listarDisponiveis() {
  // Implemente aqui
  // Retorne um array com os títulos dos livros disponíveis
  let disponiveis = [];
  for (let i = 0; i < biblioteca.length; i++) {
    if (!biblioteca[i].emprestado) {
      disponiveis.push(biblioteca[i].titulo);
    }
  }
  return disponiveis;
}

// 2

