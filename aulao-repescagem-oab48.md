# Aulão Repescagem 2ª fase · OAB 48 · Dez/26

Aula fechada e gratuita de 2ª fase em 07/12 às 20h, para quem vai refazer a 2ª fase na OAB 48 pela repescagem. Página no ar em https://vde-2fase-aula-captura.vercel.app

## Git

https://github.com/davifacanhaa/vde-2fase-aula-captura (privado, branch `main`)

## Planilha de leads

https://docs.google.com/spreadsheets/d/12n7F2UFHfGDWUFCeIrBKlgParGZCkYixLdMiJJmzRTw/edit?gid=0#gid=0

## Tags ManyChat

Pasta **Aulão Repescagem - OAB 48** (ID 34617107)

| Tag | ID |
|---|---|
| `[2f-rpc-oab48_ev-12-26] lead` | 103735952 |
| `[2f-rpc-oab48_ev-12-26] respondeu-pesquisa` | 103735953 |

## ActiveCampaign

Lista: **Captura Aulão Repescagem 2F - OAB 48 Dez/26** (ID 249)

| Tag | ID |
|---|---|
| `[2f-rpc-oab48_ev-12-26] lead` | 794 |
| `[2f-rpc-oab48_ev-12-26] respondeu-pesquisa` | 795 |

## Fluxo

1. Formulário (nome, e-mail, WhatsApp, área de 2ª fase) → envia `etapa: cadastro`
2. `/pesquisa` → envia `etapa: pesquisa` com as respostas (chave = texto da pergunta)
3. `/obrigado` → botão abre o WhatsApp com a mensagem "Quero meu ingresso para a aula de 2ª fase" (palavra-chave do fluxo no ManyChat)

Origem enviada em todo POST: `captura-2f-aula-dez26`
