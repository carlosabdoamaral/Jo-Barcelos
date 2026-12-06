# Diretrizes de design (template)

| Item        | Regra                                                                                                                 |
| ----------- | --------------------------------------------------------------------------------------------------------------------- |
| Paleta      | Definida em `tokens.json`. Todo par texto/fundo deve passar WCAG AA (4.5:1 texto normal)                              |
| Tipografia  | Pilha de fontes do sistema por padrão (melhor performance). Fontes web só com `font-display: swap` e pré-carregamento |
| Espaçamento | Use apenas os tokens de `espacamento`                                                                                 |
| Imagens     | WebP ou AVIF, `alt` descritivo, `width` e `height`, `loading="lazy"` abaixo da dobra                                  |
| Botões      | CTA principal com cor `primaria`, área de toque mínima de 44px                                                        |
| Foco        | Contorno visível em todos os elementos interativos                                                                    |

O agente `designer` substitui este arquivo pelas diretrizes do cliente.
