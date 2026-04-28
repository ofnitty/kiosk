# S6 KIOSK - Sistema Premium de Autoatendimento para Restaurantes

Sistema completo de KIOSK premium para restaurante, desenvolvido em React Native com Expo, inspirado na experiência operacional de kiosks modernos como Burger King, McDonald's, Toast Kiosk, Square Kiosk e Oracle MICROS.

## 🎨 Identidade Visual

- **Fundo**: Claro e branco predominante nas telas operacionais
- **Cor Principal**: Laranja para ações primárias
- **Confirmação**: Verde/Teal para pagamento e sucesso
- **Neutros**: Cinzas suaves para superfícies
- **Erro/Alerta**: Vermelho apenas para erros e descontos
- **Design**: Cards arredondados, sombras suaves, tipografia forte

## 📱 Telas Implementadas

1. **Tela Propaganda/Idle** (`/`) - Carrossel automático de promoções
2. **Seleção de Idioma** (`/language`) - Português, English, Español, Français + mais
3. **Tipo de Consumo** (`/order-type`) - Comer no Local ou Para Levar
4. **Seleção de Mesa** (`/table-select`) - Grid visual de mesas disponíveis
5. **Catálogo** (`/catalog`) - Produtos por categorias com busca
6. **Detalhe do Produto** (`/product-detail`) - Personalização completa
7. **Carrinho** (`/cart`) - Resumo do pedido com cupom
8. **Checkout** (`/checkout`) - Revisão e confirmação
9. **Pagamento** (`/payment`) - Cartão, PIX, Pagar no Caixa
10. **Erro de Pagamento** (`/payment-error`) - Tratamento de falhas
11. **Confirmação** (`/confirmation`) - Sucesso com número do pedido
12. **Pedido Cancelado** (`/cancelled`) - Cancelamento com opção de novo pedido

## 🏗️ Estrutura do Projeto

```
s6-kiosk/
├── app/                    # Rotas e telas (Expo Router)
│   ├── _layout.tsx         # Layout principal com timeout de inatividade
│   ├── index.tsx           # Tela propaganda/idle
│   ├── language.tsx        # Seleção de idioma
│   ├── order-type.tsx      # Comer no local / Para levar
│   ├── table-select.tsx    # Seleção de mesa
│   ├── catalog.tsx         # Catálogo de produtos
│   ├── product-detail.tsx  # Personalização de produto
│   ├── cart.tsx            # Carrinho
│   ├── checkout.tsx        # Checkout
│   ├── payment.tsx         # Pagamento
│   ├── payment-error.tsx   # Erro de pagamento
│   ├── confirmation.tsx    # Confirmação do pedido
│   └── cancelled.tsx       # Pedido cancelado
├── src/
│   ├── components/         # Componentes reutilizáveis
│   │   ├── Button.tsx
│   │   ├── ProductCard.tsx
│   │   └── index.ts
│   ├── data/               # Dados mockados
│   │   └── mockData.ts
│   ├── hooks/              # Hooks personalizados
│   │   ├── useIdleTimeout.ts
│   │   └── index.ts
│   ├── store/              # Estado global (Zustand)
│   │   └── kioskStore.ts
│   ├── types/              # Tipos TypeScript
│   │   └── index.ts
│   ├── utils/              # Utilitários
│   │   ├── formatCurrency.ts
│   │   ├── upsell.ts
│   │   ├── helpers.ts
│   │   ├── theme.ts
│   │   └── index.ts
├── assets/                 # Imagens e recursos
├── app.json                # Configuração Expo
├── package.json
└── tsconfig.json
```

## ✨ Funcionalidades Principais

### Modo Atração (Idle)
- Carrossel automático de banners promocionais
- Transições suaves entre campanhas
- Botão "Toque para começar"
- Timeout de inatividade (2 minutos) retorna ao modo propaganda

### Multi-idioma
- 4 idiomas principais na tela inicial
- Modal com 14 idiomas adicionais
- Busca por idioma
- Todo o fluxo usa o idioma selecionado

### Tipo de Consumo
- **Comer no Local**: Seleção de mesa com grid visual
- **Para Levar**: Gera número/senha de retirada

### Catálogo
- Categorias na lateral (landscape) ou topo (portrait)
- Cards de produtos com imagens grandes
- Indicadores de desconto e personalização
- Hover/touch com zoom suave

### Personalização de Produtos
- Variantes, modificadores, opcionais e adicionais
- Grupos obrigatórios e opcionais
- Escolha única ou múltipla
- Limites mínimo/máximo
- Preços dinâmicos (positivos e negativos)

### Carrinho Inteligente
- Lista de itens com personalizações resumidas
- Cupom de desconto
- Sugestões de upsell
- Edição e remoção de itens

### Checkout e Pagamento
- Pagar no caixa (gera número do pedido)
- Pagar no cartão no kiosk (simulado)
- PIX/QR Code
- Carteira digital

### Acessibilidade e UX Pública
- Texto grande e legível
- Contraste alto
- Botões grandes touch-friendly
- Linguagem simples
- Timeout de inatividade
- Botão "Chamar atendente"

## 🚀 Instalação e Execução

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento (Web)
npx expo start --web

# Executar em desenvolvimento (Android/iOS)
npx expo start

# Build para produção
npx expo export:web
```

## 📐 Responsividade

O sistema adapta-se automaticamente a:
- **Portrait** (1080x1920): Categorias em tabs superiores, carrinho inferior
- **Landscape** (1920x1080): Categorias à esquerda, produtos no centro, carrinho à direita
- Tablets Android e iPad
- Web desktop
- Totens verticais e horizontais

## 🔧 Configurações Mockadas

O sistema inclui dados mockados para:
- Produtos (burgers, pizzas, pratos, bebidas, sobremesas, etc.)
- Categorias
- Mesas (20 mesas numeradas)
- Cupons de desconto
- Banners promocionais
- Formas de pagamento
- Regras de taxa (10% tax)

## 🔄 Integração com Backend

O código está estruturado para fácil integração:
- Serviços separados em `src/data/`
- Tipos fortes TypeScript em `src/types/`
- Estado centralizado no Zustand
- Componentes reutilizáveis
- Fácil troca de mock por API real

## 📄 Licença

Desenvolvido como projeto demonstrativo premium.

---

**S6 POS** - Soluções premium para restaurantes modernos.
