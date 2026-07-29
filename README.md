# Dr. Marcelo — Site Institucional

Site institucional front-end para um médico pneumologista fictício, desenvolvido em HTML5, CSS3 e JavaScript puro.

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- Google Fonts
- Font Awesome

## Estrutura

```text
.
├── index.html
├── style.css
├── script.js
├── vercel.json
├── .gitignore
└── README.md
```

## Executar localmente

Abra o arquivo `index.html` diretamente no navegador.

Também é possível usar uma extensão de servidor local, como Live Server no Visual Studio Code.

## Publicar no Vercel

1. Envie este projeto para um repositório no GitHub.
2. Entre no Vercel e selecione **Add New > Project**.
3. Importe o repositório do GitHub.
4. Em **Framework Preset**, selecione **Other**.
5. Não informe comando de build.
6. Use `.` como diretório de saída, caso o Vercel solicite.
7. Clique em **Deploy**.

## Personalização rápida

### WhatsApp

No início do arquivo `script.js`, altere:

```js
const SITE_CONFIG = {
  whatsappNumber: "5534999999999",
  whatsappMessage: "Olá, encontrei o site do Dr. Marcelo e gostaria de agendar uma consulta."
};
```

### Cores

As cores principais estão nas variáveis `:root` no início de `style.css`.

### Imagens

As imagens demonstrativas estão definidas no `index.html`. Para usar imagens próprias, crie uma pasta `assets/images` e atualize os caminhos no HTML.

## Observação

Todos os dados profissionais, registros, endereço e depoimentos exibidos neste projeto são fictícios e usados somente para demonstração educacional.
