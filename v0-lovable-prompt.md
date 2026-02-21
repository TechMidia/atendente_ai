# Prompt para V0/Lovable — Gestão de Clientes + Geração de Artes via n8n

Crie uma aplicação web com duas áreas principais e visual moderno, responsivo, semântico e acessível:

1. **Administração de Clientes**
2. **Geração de Conteúdo**

A interface deve funcionar sem backend próprio, chamando apenas um **webhook POST do n8n** configurável na UI.

---

## Requisitos Gerais

- Stack frontend padrão do V0/Lovable (componentes com estado local).
- Persistir clientes e configuração de webhook no navegador (localStorage).
- Exibir feedback de erro/sucesso e estados de loading.
- Validar campos obrigatórios antes de qualquer envio.
- Não permitir envio se dados mínimos do cliente para o tipo de arte não estiverem configurados.

---

## 1) Área: Administração de Clientes

### Objetivo
Cadastrar, editar, listar e excluir clientes com links necessários para produção de artes.

### Modelo de Cliente

```ts
{
  id: string; // obrigatório, único, regex ^[a-z0-9_]+$
  displayName: string; // obrigatório
  notes?: string;
  card: {
    sheetLink?: string; // se preenchido, deve começar com https://
    canvaTemplateLink?: string; // se preenchido, deve começar com https://
  };
  carousel: {
    sheetLink?: string; // se preenchido, deve começar com https://
    canvaTemplateLink?: string; // se preenchido, deve começar com https://
  };
}
```

### Campos do Formulário

- **ID Interno** (texto obrigatório)
  - validação: `^[a-z0-9_]+$`
  - único entre clientes
- **Nome de Exibição** (texto obrigatório)
- **Card Único**
  - Link Planilha Card (URL opcional, deve iniciar com `https://`)
  - Link Template Canva Card (URL opcional, deve iniciar com `https://`)
- **Carrossel**
  - Link Planilha Carrossel (URL opcional, deve iniciar com `https://`)
  - Link Template Canva Carrossel (URL opcional, deve iniciar com `https://`)
- **Notas** (textarea opcional)

### Listagem de Clientes

- Tabela ou cards com:
  - Nome de exibição
  - ID interno
  - Indicadores de links configurados (Card/Carrossel)
  - Ações: **Editar** e **Excluir**

### Validações

- Bloquear salvar se:
  - `id` inválido
  - `id` duplicado
  - URLs preenchidas sem `https://`

---

## 2) Área: Geração de Conteúdo

### Objetivo
Criar arte do tipo **card** ou **carrossel** para um cliente e controlar o loop de sessão até conclusão.

### Campos

1. **Webhook URL (configurável)**
   - input obrigatório na hora de enviar
   - deve iniciar com `https://`

2. **Selecionar Cliente**
   - dropdown com `displayName`
   - internamente usar `id`

3. **Tipo de Arte**
   - radio/select: `card` ou `carrossel`
   - mutuamente exclusivo

4. **Conteúdo Bruto**
   - textarea
   - obrigatório para ação `adicionar`

### Regras de Elegibilidade

- Se tipo = `card`, exigir no cliente:
  - `card.sheetLink` e `card.canvaTemplateLink`
- Se tipo = `carrossel`, exigir no cliente:
  - `carousel.sheetLink` e `carousel.canvaTemplateLink`
- Se faltarem links obrigatórios, desabilitar envio e mostrar mensagem clara.

---

## Contrato de Webhook (n8n)

### Payload para adicionar conteúdo

```json
{
  "cliente": "<id_interno>",
  "tipo_arte": "<card|carrossel>",
  "acao": "adicionar",
  "conteudo_bruto": "<texto>",
  "session_id": "<session id gerado ou existente>",
  "clientConfig": {
    "card": {
      "link_planilha": "<url planilha card>",
      "link_template_canva": "<url template canva card>"
    },
    "carrossel": {
      "link_planilha": "<url planilha carrossel>",
      "link_template_canva": "<url template canva carrossel>"
    }
  }
}
```

### Payload para concluir criação

```json
{
  "cliente": "<id_interno>",
  "tipo_arte": "<card|carrossel>",
  "acao": "concluir",
  "conteudo_bruto": "",
  "session_id": "<mesma session>",
  "clientConfig": {
    "card": {
      "link_planilha": "<url planilha card>",
      "link_template_canva": "<url template canva card>"
    },
    "carrossel": {
      "link_planilha": "<url planilha carrossel>",
      "link_template_canva": "<url template canva carrossel>"
    }
  }
}
```

### Resposta esperada

```json
{
  "status": "ok",
  "session_id": "abc123",
  "acoes": ["continuar_com_outro_conteudo", "concluir_criacao"],
  "sheet_link": "https://...",
  "canva_url": "https://..."
}
```

- `sheet_link` e `canva_url` podem vir apenas após `acao = "concluir"`.

---

## Lógica de Sessão e Loop

- Ao primeiro envio (`adicionar`):
  - se não existir `session_id`, gerar UUID no frontend e enviar.
  - salvar `session_id` ativo no estado.
- Após resposta com `acoes`:
  - exibir botões:
    - **Continuar com outro conteúdo**
    - **Concluir criação**

### Ação: Continuar com outro conteúdo

- limpar apenas campo de conteúdo
- manter cliente, tipo de arte e `session_id`
- novo envio com `acao = "adicionar"`

### Ação: Concluir criação

- enviar com `acao = "concluir"` e mesma `session_id`
- ao receber retorno final, mostrar:
  - `sheet_link`
  - `canva_url`
- exibir botão de copiar para cada link
- permitir “Nova criação” limpando sessão atual

---

## UX e Estados

- Botões principais:
  - **Enviar conteúdo**
  - **Continuar com outro conteúdo**
  - **Concluir criação**
- Loading por ação assíncrona
- Tratamento de erro:
  - falha HTTP
  - timeout/rede
  - JSON inválido
  - payload de resposta sem campos mínimos
- Mostrar mensagens de erro legíveis para usuário
- Mostrar preview do payload enviado (modo debug opcional)

---

## Estrutura de Componentes (sugestão)

- `App`
  - `ClientAdminSection`
    - `ClientForm`
    - `ClientList`
  - `ContentGeneratorSection`
    - `WebhookSettings`
    - `GenerationForm`
    - `SessionActions`
    - `FinalResult`

---

## Funções de Domínio (obrigatório gerar)

- `validateInternalId(id)`
- `isHttpsUrl(url)`
- `validateClient(client, existingClients)`
- `canGenerateForType(client, type)`
- `buildWebhookPayload({client, type, action, content, sessionId})`
- `postWebhook(url, payload)`
- `normalizeWebhookResponse(data)`

---

## Requisitos de Qualidade

- Código limpo e tipado (TypeScript se disponível no template)
- Componentes reutilizáveis
- Semântica HTML adequada
- Estados previsíveis
- Mensagens de erro úteis
- Design claro para operação diária

