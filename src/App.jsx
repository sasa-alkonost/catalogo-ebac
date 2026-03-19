import { useState, useEffect } from 'react'

const produtosMock = [
  {
    id: 1,
    nome: 'Câmera Analógica Vintage',
    preco: 349.90,
    imagem: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80',
    descricao: 'Câmera de filme 35mm perfeita para fotografia artística e colecionadores.',
  },
  {
    id: 2,
    nome: 'Fone de Ouvido Over-Ear',
    preco: 599.00,
    imagem: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
    descricao: 'Áudio de alta fidelidade com cancelamento de ruído e 30h de bateria.',
  },
  {
    id: 3,
    nome: 'Relógio Minimalista',
    preco: 420.00,
    imagem: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
    descricao: 'Design escandinavo, pulseira de couro legítimo e mostrador ultrafino.',
  },
  {
    id: 4,
    nome: 'Mochila Urbana',
    preco: 780.00,
    imagem: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
    descricao: 'Couro sintético de alta qualidade com compartimento para notebook 15".',
  },
  {
    id: 5,
    nome: 'Luminária de Mesa LED',
    preco: 215.50,
    imagem: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80',
    descricao: 'Temperatura ajustável, base giratória 360° e carregamento USB integrado.',
  },
  {
    id: 6,
    nome: 'Caderno Artesanal A5',
    preco: 89.90,
    imagem: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80',
    descricao: 'Capa de cortiça natural, papel offset 90g e costura artesanal. 192 páginas.',
  },
]

// Componente que mostra o "carregando..." enquanto os produtos não chegam
function Loading() {
  return (
    <div className="flex flex-col items-center py-20 gap-3">
      <div className="w-10 h-10 border-4 border-blue-900 border-t-yellow-400 rounded-full animate-spin" />
      <p className="text-blue-300">Carregando produtos...</p>
    </div>
  )
}

// Componente que exibe as informações de um produto
// Recebe os dados via props: nome, preco, imagem e descricao
function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <div className="bg-blue-950 border border-blue-800 rounded-2xl overflow-hidden hover:border-yellow-400 hover:-translate-y-1 transition-all duration-300">
      <img src={imagem} alt={nome} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg mb-1">{nome}</h3>
        <p className="text-blue-300 text-sm mb-3">{descricao}</p>
        <p className="text-yellow-400 font-bold text-lg">
          {preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </p>
      </div>
    </div>
  )
}

// Componente do formulário para cadastrar um novo produto
function FormularioProduto({ onAdicionar }) {
  // Estado para guardar o que o usuário digita em cada campo
  const [nome, setNome]           = useState('')
  const [preco, setPreco]         = useState('')
  const [imagem, setImagem]       = useState('')
  const [descricao, setDescricao] = useState('')
  const [mensagem, setMensagem]   = useState('')

  function handleSubmit(e) {
    e.preventDefault() // evita recarregar a página

    // Validação básica dos campos obrigatórios
    if (!nome || !preco || !descricao) {
      setMensagem('erro')
      return
    }

    // Cria o objeto do novo produto
    const novoProduto = {
      id: Date.now(),
      nome: nome,
      preco: parseFloat(preco),
      imagem: imagem,
      descricao: descricao,
    }

    // Envia o produto para o componente pai (App)
    onAdicionar(novoProduto)

    // Limpa os campos após enviar
    setNome('')
    setPreco('')
    setImagem('')
    setDescricao('')
    setMensagem('sucesso')
  }

  const estiloInput = "w-full bg-blue-900 border border-blue-700 rounded-lg px-3 py-2 text-white placeholder-blue-400 outline-none focus:border-yellow-400"

  return (
    <div className="bg-blue-950 border border-blue-800 rounded-2xl p-6 mb-10">
      <h2 className="text-yellow-400 text-xl font-bold mb-1">Cadastrar Produto</h2>
      <p className="text-blue-300 text-sm mb-5">Preencha os campos para adicionar um item ao catálogo.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">

        <div>
          <label className="text-blue-300 text-sm block mb-1">Nome do produto *</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="ex.: Tênis Esportivo"
            className={estiloInput}
      />
    </div>

        <div>
          <label className="text-blue-300 text-sm block mb-1">Preço (R$) *</label>
          <input
            type="number"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            placeholder="ex.: 199.90"
            min="0"
            step="0.01"
            className={estiloInput}
          />
        </div>

        <div>
          <label className="text-blue-300 text-sm block mb-1">URL da imagem (opcional)</label>
          <input
            type="text"
            value={imagem}
            onChange={(e) => setImagem(e.target.value)}
            placeholder="https://..."
            className={estiloInput}
          />
        </div>

        <div>
          <label className="text-blue-300 text-sm block mb-1">Descrição *</label>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descreva o produto..."
            rows={3}
            className={estiloInput}
          />
        </div>

        <button
          type="submit"
          className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold py-2.5 rounded-lg transition-colors"
        >
          Adicionar Produto
        </button>

        {/* Mostra mensagem de sucesso ou erro */}
        {mensagem === 'sucesso' && <p className="text-green-400 text-sm">✓ Produto adicionado com sucesso!</p>}
        {mensagem === 'erro'    && <p className="text-red-400 text-sm">Preencha todos os campos obrigatórios!</p>}

      </form>
    </div>
  )
}

// Componente principal que junta tudo
export default function App() {
  // Estado que guarda a lista de produtos
  const [produtos, setProdutos] = useState([])

  // Estado que controla se está carregando ou não
  const [carregando, setCarregando] = useState(true)

  // useEffect roda uma vez quando o componente é montado
  // Simula uma chamada de API com setTimeout
  useEffect(() => {
    setTimeout(() => {
      setProdutos(produtosMock) // carrega os produtos mockados
      setCarregando(false)      // para de mostrar o "carregando..."
    }, 1800)
  }, [])

  // Função chamada pelo formulário para adicionar um novo produto
  function adicionarProduto(novoProduto) {
    setProdutos([novoProduto, ...produtos])
  }

  return (
    <div className="min-h-screen bg-blue-950">

      {/* Cabeçalho */}
      <header className="bg-blue-900 border-b-2 border-yellow-400 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-yellow-400">🛍️ Catálogo de Produtos</h1>
          <span className="text-blue-300 text-sm border border-blue-700 px-3 py-1 rounded-full">
            {produtos.length} {produtos.length === 1 ? 'produto' : 'produtos'}
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">

        {/* Formulário de cadastro */}
        <FormularioProduto onAdicionar={adicionarProduto} />

        {/* Título da lista */}
        <h2 className="text-white text-xl font-bold mb-4">
          Produtos cadastrados{' '}
          <span className="text-yellow-400">({produtos.length})</span>
          </h2>

        {/* Mostra loading, lista vazia ou os cards */}
        {carregando ? (
          <Loading />
        ) : produtos.length === 0 ? (
          <p className="text-blue-400 text-center py-16">Nenhum produto cadastrado ainda.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {produtos.map((produto) => (
              <ProdutoCard
                key={produto.id}
                nome={produto.nome}
                preco={produto.preco}
                imagem={produto.imagem}
                descricao={produto.descricao}
              />
            ))}
          </div>
        )}

      </main>

      {/* Rodapé */}
      <footer className="text-center text-blue-500 text-xs py-6 border-t border-blue-800">
        © {new Date().getFullYear()} Catálogo de Produtos
      </footer>

    </div>
  )
}
