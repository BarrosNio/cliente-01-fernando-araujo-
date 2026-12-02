# Site Institucional — Assistência Técnica Especializada em Smartphones

Site institucional comercial moderno desenvolvido com o conceito visual **Premium Technology**, projetado para transmitir profissionalismo, especialização técnica, organização e alta conversão de visitantes em solicitações de orçamento.

---

## 1. Apresentação do Projeto

Este projeto foi estruturado em componentes independentes e desacoplados, mantendo todos os dados comerciais centralizados em um único arquivo de configuração (`src/config/businessConfig.ts`). Dessa forma, a personalização de número de WhatsApp, nome comercial, endereço, horários, imagens e depoimentos reais é rápida, segura e sem necessidade de alterar a lógica dos componentes.

### Paleta Visual (Premium Technology)
- **Azul-marinho profundo (Fundo Principal):** `#080F1D`
- **Fundo secundário:** `#101B2D`
- **Azul tecnológico:** `#147BFF`
- **Azul luminoso:** `#32A8FF`
- **Branco:** `#FFFFFF`
- **Cinza técnico:** `#A7B2C3`

---

## 2. Tecnologias Utilizadas

- **React 18** (Componentização e gerenciamento de estado)
- **TypeScript** (Tipagem estática e segurança de dados)
- **Vite** (Bundler rápido e servidor de desenvolvimento moderno)
- **Tailwind CSS** (Estilização utilitária, responsividade e design system customizado)
- **Lucide React** (Ícones modernos e consistentes)

---

## 3. Estrutura de Arquivos

```text
├── public/
│   ├── favicon.svg                 # Favicon SVG exclusivo
│   └── images/                     # Fotografias ilustrativas de alta qualidade
│       ├── hero-technician.jpg
│       ├── gallery-maintenance.jpg
│       ├── gallery-equipment.jpg
│       ├── gallery-screen.jpg
│       ├── gallery-components.jpg
│       └── gallery-workbench.jpg
├── src/
│   ├── components/
│   │   ├── Header.tsx              # Cabeçalho fixo com menu desktop/mobile
│   │   ├── Hero.tsx                # Apresentação principal e indicadores de confiança
│   │   ├── Services.tsx            # 6 cartões de serviços com link individual para WhatsApp
│   │   ├── Advantages.tsx          # Sobre nós e os 6 diferenciais técnicos
│   │   ├── Process.tsx             # Linha do tempo em 4 etapas ("Como Funciona")
│   │   ├── Gallery.tsx             # Galeria de trabalhos com visualização ampliada (Lightbox)
│   │   ├── Testimonials.tsx        # Seção preparada para avaliações reais de clientes
│   │   ├── Contact.tsx             # Chamada final + Formulário validado + Canais e Mapa
│   │   └── Footer.tsx              # Rodapé institucional + Botão voltar ao topo
│   ├── config/
│   │   └── businessConfig.ts       # CONFIGURAÇÃO CENTRALIZADA DE DADOS DO CLIENTE
│   ├── hooks/
│   │   └── useScrollReveal.ts      # Hook para animações suaves durante a rolagem
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 4. Instruções de Instalação e Execução Local

### Pré-requisitos
- **Node.js** (versão 18 ou superior recomendada)
- **npm**

### Passo a passo

1. Instale as dependências do projeto:
   ```bash
   npm install
   ```

2. Execute o servidor de desenvolvimento local:
   ```bash
   npm run dev
   ```

3. Acesse o endereço exibido no terminal (normalmente `http://localhost:5173`).

---

## 5. Como Gerar o Build de Produção

Para compilar e otimizar o projeto para publicação:

```bash
npm run build
```

Os arquivos estáticos otimizados serão gerados na pasta `dist/`. Para testar localmente o build gerado:

```bash
npm run preview
```

---

## 6. Guia de Personalização dos Dados do Cliente

Todas as informações comerciais ficam centralizadas em:
**`src/config/businessConfig.ts`**

### Como alterar o número do WhatsApp
Abra `src/config/businessConfig.ts` e localize o bloco `contact`:
```ts
contact: {
  whatsappNumber: '5511999999999', // Apenas números: DDI (55) + DDD + Número
  whatsappDisplay: '(11) 99999-9999',
  ...
}
```
Todos os botões do site (Cabeçalho, Serviços, Chamada Final, Formulário e Botão Flutuante) utilizam automaticamente esse número com mensagens personalizadas.

### Como alterar Nome, Endereço, Horário e Redes Sociais
No mesmo arquivo `src/config/businessConfig.ts`:
- **`brand`**: Altere `name`, `fullName`, `logoTextPrimary` e `logoTextAccent`.
- **`contact`**: Atualize `phoneDisplay`, `instagramHandle`, `instagramUrl` e `emailDisplay`.
- **`location`**: Atualize `addressLine1`, `addressLine2`, `workingHours` e `googleMapsSearchUrl`.

### Como substituir Imagens por Fotos Reais do Cliente
1. Coloque as fotos reais do laboratório/assistência dentro da pasta `public/images/`.
2. Mantenha os mesmos nomes de arquivo (`hero-technician.jpg`, `gallery-maintenance.jpg`, etc.) **ou** altere os caminhos em `src/config/businessConfig.ts` nos blocos `hero.heroImage` e `gallery`.

### Como inserir Depoimentos Reais
No bloco `testimonials` dentro de `src/config/businessConfig.ts`, substitua os itens demonstrativos pelos relatos autênticos enviados pelos clientes da assistência.

---

## 7. Publicação (Deploy)

O projeto já está configurado com `base: './'` no `vite.config.ts`, permitindo publicação imediata em:
- **Vercel** (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`)
- **Netlify** (Build Command: `npm run build`, Publish Directory: `dist`)
- **GitHub Pages** (Publicando o conteúdo da pasta `dist`)
