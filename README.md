# 🧩 TrabalhoConclusaoAulaMobile-PosImpacta

Aplicativo **React Native** desenvolvido como **trabalho de conclusão** da disciplina de Desenvolvimento Mobile na Pós Impacta.
O projeto consiste em um **aplicativo de controle de acesso**, conforme o tema proposto, evoluído para um **cofre de senhas seguras** com **armazenamento local criptografado** e **autenticação local**.

---

## 🎯 Contexto

Este projeto segue **a opção 2** apresentada na atividade do **Classroom**, que previa:

**Critérios de aceite:**

* Desenvolver um aplicativo de controle de acesso contendo:

  * Tela de login
  * Tela de listagem
  * Tela de cadastro e atualização de usuário
* Utilizar **armazenamento local** com [AsyncStorage](https://react-native-async-storage.github.io/async-storage/docs/usage)

---

## 💡 Proposta e aprimoramentos

A proposta original foi **mantida integralmente**, porém o grupo optou por **aperfeiçoar a implementação**, agregando **melhorias de segurança e experiência de uso** sem fugir do tema central de **controle de acesso local**.

1. **Foco do app**
   O aplicativo atua como um **cofre de senhas**, permitindo ao usuário armazenar suas credenciais de forma **segura e criptografada** no dispositivo.

2. **Estrutura funcional**
   O app conta com:

   * **4 telas principais:** Inicial, Login, Cadastro e Home
   * **4 modais inferiores:** Cadastro, Visualização, Edição e Exclusão

3. **Segurança aprimorada**
   Em conjunto com o **AsyncStorage**, foi implementado um fluxo de **criptografia de dados** utilizando a biblioteca **CryptoJS**, garantindo uma camada adicional de proteção às informações sensíveis.

4. **Configuração para avaliação**
   O arquivo `.env` foi **intencionalmente commitado** apenas para **facilitar a avaliação do professor**, sem impacto em segurança real do projeto.

---

## 👥 Participantes

| Nome                               | RA      |
| ---------------------------------- | ------- |
| Eduardo de Oliveira Barros         | 2020008 |
| Lucas Wagner Pessoa Froes          | 2502350 |
| Augusto Amorim de Matos            | 2500976 |
| Gabriel Olimpio Ferreira Francisco | 2502238 |
| Lucas Nogueira Cortes              | 2501406 |
| Haron Cavalaro Moreira             | 2103031 |
| Marco Antônio Gabriel              | 2201777 |
| Paulo Ricardo Santos Lima          | 1903443 |
| Willian de Araujo Julião           | 2502529 |
| Felipe Neves de Souza              | 1601586 |

---

## ⚙️ Tecnologias

* **React Native (CLI)**
* **TypeScript**
* **@react-navigation/native**
* **react-native-notifier**
* **react-native-gesture-handler**
* **@react-native-async-storage/async-storage** (com wrapper para criptografia via **CryptoJS**)

---

## 🧱 Requisitos de desenvolvimento

* Node.js 16+
* Yarn ou npm
* JDK + Android SDK (para Windows)
* Emulador ou dispositivo Android configurado
* (Opcional — macOS) Xcode para build iOS

---

## 🚀 Instalação

Abra o terminal no diretório do projeto:

```bash
cd e:\Projetos\TrabalhoConclusaoAulaMobile-PosImpacta
yarn install
# ou
npm install
```

Se estiver em macOS, rode:

```bash
npx pod-install ios
```

---

## ▶️ Execução (Android)

1. Inicie o emulador Android ou conecte o dispositivo.
2. Inicie o servidor Metro:

```bash
yarn start
# ou
npm run start
```

3. Em outro terminal:

```bash
npx react-native run-android
```

---

## 🗂️ Estrutura principal do projeto

```
App.tsx                      # Ponto de entrada (NotifierWrapper)
src/
 ├─ views/                   # Telas e hooks (login, home, register etc.)
 ├─ navigation/              # Configuração de rotas
 ├─ services/storage/        # Wrapper seguro (getSecureItem / setSecureItem)
 ├─ models/                  # Modelos e tipos (User, SecurePassword...)
 └─ components/              # Componentes reutilizáveis
```

---

## 📜 Scripts úteis (package.json)

```bash
yarn start         # Inicia Metro
yarn android       # Build e execução Android
```

---

## 📸 Fluxos do projeto

### Tela inicial

![tela inicial](./src/assets/telaInicial.png)

### Tela de cadastro

![tela cadastro](./src/assets/telaCadastro.png)

### Tela de login

![tela login](./src/assets/telaLogin.png)

### Tela principal (sem registros)

![sem registros](./src/assets/telaPrincipalSemRegistro.png)

### Tela principal – Modal de cadastro

![modal cadastro](./src/assets/modalCadastro.png)

### Tela principal (com registros)

![com registros](./src/assets/telaPrincipalComRegistro.png)

### Modal de visualização de senha

#### Autenticação de senha de acesso

![autenticação visualização](./src/assets/modalAutenticacaoVisualizacao.png)

#### Visualização de senha cadastrada

![visualização senha](./src/assets/modalVisualizacaoSenha.png)

### Modal de exclusão de senha

![modal exclusão](./src/assets/modalExclusao.png)

### Modal de edição de registro

#### Autenticação de senha de acesso

![autenticação edição](./src/assets/modalAutenticacaoEdicao.png)

#### Edição de campos

![modal edição](./src/assets/modalEdicao.png)

---

## 📄 Licença

Projeto acadêmico desenvolvido para fins de estudo.
Pode ser adaptado conforme políticas institucionais ou necessidades individuais.
