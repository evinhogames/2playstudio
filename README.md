# 🎮 2PlayStudio - Site de Mods FiveM

Um site moderno e responsivo para uma loja de mods de FiveM, desenvolvido com HTML, CSS e JavaScript puro.

## ✨ Características

- **Design Dark Moderno** com tema laranja neon (#ff6600)
- **Totalmente Responsivo** para mobile, tablet e desktop
- **Tipografia Futurista** usando fontes Orbitron e Rajdhani
- **Efeitos Visuais** com animações CSS e JavaScript
- **Card de Promoção** que aparece após 5 segundos
- **Validação de Formulários** completa
- **Sistema de Filtros** para produtos e vídeos
- **Navegação Intuitiva** com menu mobile

## 🚀 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos com variáveis CSS e Grid/Flexbox
- **JavaScript ES6+** - Funcionalidades interativas
- **Google Fonts** - Orbitron e Rajdhani
- **Design Responsivo** - Mobile-first approach

## 📁 Estrutura do Projeto

```
2playstudio_agosto 2025/
├── index.html          # Página inicial
├── registro.html       # Página de criação de conta
├── login.html          # Página de login
├── reset.html          # Página de reset de senha
├── loja.html           # Página da loja de mods
├── video.html          # Página de vídeos
├── css/
│   └── style.css       # Estilos principais
├── js/
│   └── script.js       # Funcionalidades JavaScript
├── img/                # Pasta de imagens
│   └── README.md       # Guia de imagens necessárias
└── README.md           # Este arquivo
```

## 🎯 Funcionalidades

### Página Inicial
- Hero section com chamada para ação
- Seção de recursos da empresa
- Mods em destaque
- Card de promoção automático

### Sistema de Autenticação
- **Registro**: Nome, email, senha, confirmação
- **Login**: Email e senha
- **Reset**: Recuperação de senha
- Validação em tempo real

### Loja de Mods
- Grid de produtos responsivo
- Filtros por categoria (Veículos, Scripts, Mapas, Packs)
- Botões de compra funcionais
- Seção de promoções

### Página de Vídeos
- Thumbnails de vídeos organizados
- Filtros por categoria
- Botões de play simulados
- Vídeos em destaque

## 🎨 Design System

### Cores
- **Primária**: #ff6600 (Laranja neon)
- **Fundo**: #0a0a0a (Preto escuro)
- **Cards**: #111111 (Preto médio)
- **Texto**: #ffffff (Branco)

### Tipografia
- **Títulos**: Orbitron (Futurista)
- **Corpo**: Rajdhani (Legível)

### Componentes
- Botões com efeitos neon
- Cards com hover animations
- Navegação fixa com backdrop blur
- Modais responsivos

## 📱 Responsividade

O site é totalmente responsivo e funciona perfeitamente em:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🚀 Como Usar

### 1. Clone o Projeto
```bash
git clone [URL_DO_REPOSITORIO]
cd 2playstudio_agosto\ 2025
```

### 2. Adicione as Imagens
- Coloque todas as imagens necessárias na pasta `img/`
- Consulte `img/README.md` para detalhes das imagens

### 3. Abra no Navegador
- Abra `index.html` em qualquer navegador moderno
- Ou use um servidor local para melhor experiência

### 4. Personalize
- Edite `css/style.css` para mudar cores e estilos
- Modifique `js/script.js` para alterar funcionalidades
- Atualize o conteúdo HTML conforme necessário

## 🔧 Personalização

### Mudando Cores
Edite as variáveis CSS em `css/style.css`:
```css
:root {
    --primary-color: #ff6600;    /* Cor principal */
    --bg-dark: #0a0a0a;         /* Fundo escuro */
    --text-primary: #ffffff;     /* Texto principal */
}
```

### Adicionando Novos Mods
1. Copie a estrutura do card de produto em `loja.html`
2. Atualize imagem, título, descrição e preço
3. Adicione a imagem correspondente na pasta `img/`

### Modificando Funcionalidades
- **Card de Promoção**: Ajuste o tempo em `js/script.js` linha 45
- **Validação**: Modifique as funções de validação
- **Filtros**: Adicione novas categorias nos botões de filtro

## 📸 Imagens Necessárias

O site requer várias imagens para funcionar corretamente. Consulte `img/README.md` para a lista completa e especificações.

**Imagens Principais:**
- Hero background (1920x1080px)
- Thumbnails de mods (400x300px)
- Imagens de produtos (500x400px)
- Thumbnails de vídeos (500x400px)

## 🌟 Recursos Avançados

- **Lazy Loading** para imagens
- **Intersection Observer** para animações
- **Debounce** para otimização de performance
- **Local Storage** para dados de usuário
- **Service Workers** (preparado para PWA)

## 🐛 Solução de Problemas

### Imagens não carregam
- Verifique se as imagens estão na pasta `img/`
- Confirme se os nomes dos arquivos estão corretos
- Verifique o console do navegador para erros

### JavaScript não funciona
- Certifique-se de que o arquivo `js/script.js` está sendo carregado
- Verifique o console do navegador para erros
- Confirme se está usando um navegador moderno

### Problemas de responsividade
- Teste em diferentes tamanhos de tela
- Verifique se o viewport meta tag está presente
- Confirme se as media queries estão funcionando

## 📈 Próximos Passos

- [ ] Integração com backend real
- [ ] Sistema de pagamento
- [ ] Área do usuário logado
- [ ] Sistema de avaliações
- [ ] Chat de suporte
- [ ] PWA (Progressive Web App)

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato

- **Email**: contato@2playstudio.com
- **Discord**: 2PlayStudio
- **Website**: [URL_DO_SITE]

---

**Desenvolvido com ❤️ para a comunidade FiveM**
