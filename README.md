# Emprego+ - Plataforma de Empregos Estática

Este é um protótipo estático da plataforma de empregos Emprego+, desenvolvido com HTML, CSS e JavaScript puros. Ele demonstra os princípios de design e as funcionalidades básicas da interface do usuário, sem a necessidade de um backend ou APIs.

## 🚀 Funcionalidades Demonstradas

- **Design "Calmo"**: Paleta de cores suaves (tons pastel de azul, verde água e cinza claro), espaçamento generoso e tipografia legível com fonte Inter.
- **Navegação Intuitiva**: Estrutura de página clara, menu mobile responsivo e navegação suave entre seções.
- **Componentes UI**: Barra de busca interativa, cards de vagas com match score, filtros dinâmicos e elementos interativos.
- **Microinterações**: Transições suaves (300ms), efeitos de hover discretos e animações de entrada.
- **Responsividade**: Layout adaptável para diferentes tamanhos de tela (mobile-first).
- **Interatividade JavaScript**: Busca em tempo real, filtros de vagas, validação de formulários e notificações.
- **Acessibilidade**: Navegação por teclado, contraste adequado e suporte a leitores de tela.

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica da página com tags apropriadas
- **CSS3**: Estilização avançada com CSS Variables, Grid, Flexbox e animações
- **JavaScript ES6+**: Interatividade moderna com event listeners, intersection observer e manipulação do DOM
- **Google Fonts**: Tipografia Inter para uma aparência profissional

## 📁 Estrutura do Projeto

```
emprego-plus-static/
├── index.html              # Página principal
├── style.css               # Estilos CSS com design system
├── script.js               # Lógica JavaScript
├── favicon.png             # Ícone do site
├── images/                 # Imagens e ilustrações
│   ├── logo.png            # Logo da marca
│   ├── hero-illustration.png
│   ├── empty-state.png
│   └── benefits-ai.png
├── README.md               # Este arquivo
└── todo.md                 # Lista de tarefas do projeto
```

## 🚀 Como Visualizar

Para visualizar o site, basta abrir o arquivo `index.html` em qualquer navegador web moderno.

### Opção 1: Abertura Direta
```bash
# Exemplo (Linux/macOS)
open index.html

# Exemplo (Windows)
start index.html
```

### Opção 2: Servidor Local
```bash
# Python 3
python3 -m http.server 8000

# Node.js (se tiver npx)
npx serve .

# Acesse: http://localhost:8000
```

## 🎨 Design System

O projeto segue um design system consistente baseado nos princípios de "estética calma":

### Paleta de Cores
- **Primary**: Azul suave (#0ea5e9 a #0284c7)
- **Secondary**: Verde água (#14b8a6 a #0d9488)
- **Neutral**: Cinzas suaves (#f8fafc a #1e293b)
- **Semantic**: Verde (#22c55e), Amarelo (#f59e0b), Vermelho (#ef4444)

### Tipografia
- **Fonte**: Inter (Google Fonts)
- **Tamanhos**: 12px a 60px (sistema baseado em rem)
- **Pesos**: 300 (Light) a 700 (Bold)

### Espaçamento
- **Sistema**: Baseado em múltiplos de 4px
- **Variáveis**: --space-1 (4px) a --space-24 (96px)

### Componentes
- **Botões**: Primary, Outline, Small, Large
- **Cards**: Job cards com hover effects e match scores
- **Inputs**: Com validação e estados de foco
- **Navegação**: Desktop e mobile responsiva

## ⚡ Funcionalidades JavaScript

### Navegação Mobile
- Menu hambúrguer animado
- Overlay responsivo
- Fechamento automático ao clicar em links

### Busca Inteligente
- Sugestões em tempo real (debounced)
- Validação de formulários
- Simulação de resultados de busca

### Filtros de Vagas
- Filtros dinâmicos por tipo de trabalho
- Animações de entrada/saída
- Contador de resultados

### Animações
- Scroll reveal com Intersection Observer
- Microinterações nos cards
- Transições suaves entre estados

### Sistema de Notificações
- Notificações toast animadas
- Diferentes tipos (info, success, warning, error)
- Auto-dismiss após 4 segundos

### Easter Eggs
- Código Konami para efeito especial
- Monitoramento de performance
- Logs de desenvolvimento

## 🔧 Recursos Avançados

### Acessibilidade (WCAG AA)
- Navegação por teclado
- Contraste adequado
- Labels semânticos
- Suporte a leitores de tela

### Performance
- CSS otimizado com variáveis
- JavaScript modular
- Imagens otimizadas
- Carregamento progressivo

### Responsividade
- Mobile-first approach
- Breakpoints: 640px, 768px, 1024px
- Grid e Flexbox para layouts flexíveis
- Touch-friendly em dispositivos móveis

## 🔮 Próximos Passos (Roadmap Conceitual)

Este projeto serve como base para um desenvolvimento futuro, que incluiria:

### Backend Integration
- API REST para gerenciamento de vagas
- Sistema de autenticação de usuários
- Banco de dados para perfis e candidaturas

### IA e Machine Learning
- **JobMatch AI**: Sistema de recomendação inteligente
- **Chatbot**: Assistente virtual para candidatos
- **Auto-preenchimento**: Extração de dados de currículos
- **Análise de sentimentos**: Feedback de entrevistas

### Funcionalidades Avançadas
- Dashboard completo para candidatos
- Painel de analytics para empresas
- Sistema de mensagens em tempo real
- Integração com LinkedIn e outras plataformas

### Tecnologias Futuras
- React.js ou Vue.js para frontend
- Node.js + Express para backend
- MongoDB ou PostgreSQL para dados
- Docker para containerização
- AWS/Azure para cloud hosting

## 🤝 Contribuição

Este é um projeto de demonstração. Contribuições não são esperadas, mas feedback é sempre bem-vindo para melhorias futuras.

## 📄 Licença

Este projeto é de código aberto e está sob a licença MIT.

## 📞 Suporte

Para dúvidas sobre implementação ou funcionalidades:
- Consulte a documentação inline no código
- Verifique os comentários nos arquivos CSS e JavaScript
- Analise a estrutura HTML semântica

---

**Emprego+** - Conectando talentos e oportunidades com inteligência artificial 🚀

*Desenvolvido com ❤️ usando tecnologias web modernas*

