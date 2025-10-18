# TrabalhoConclusaoAulaMobile-PosImpacta

Aplicativo React Native para gerenciamento de "senhas seguras" (ex.: nomes e senhas) com armazenamento criptografado e autenticação local. Projeto usado como trabalho de conclusão de curso / estudo.

## Participantes

* Eduardo de Oliveira Barros - 2020008
* Lucas Wagner Pessoa Froes - 2502350
* Augusto Amorim de Matos - 2500976
* Gabriel Olimpio Ferreira Francisco - 2502238
* Lucas Nogueira Cortes - 2501406
* Haron Cavalaro Moreira - 2103031
* Marco Antônio Gabriel - 2201777
* Paulo Ricardo Santos Lima - 1903443
* Willian de Araujo Julião - 2502529
* Felipe Neves de Souza - 1601586


## Tecnologias
- React Native (CLI)
- TypeScript
- @react-navigation/native
- react-native-notifier
- react-native-gesture-handler
- @react-native-async-storage/async-storage (com wrapper/encrypted storage)

## Requisitos (desenvolvimento)
- Node.js 16+ (ou compatível)
- Yarn ou npm
- JDK + Android SDK (para Windows)
- Dispositivo/emulador Android configurado
- (macOS) Xcode para iOS

## Instalação
Abra o terminal no diretório do projeto (Windows):
```bash
cd e:\Projetos\TrabalhoConclusaoAulaMobile-PosImpacta
yarn install
# ou
npm install
```

Se estiver usando dependências nativas, execute:
```bash
npx pod-install ios   # apenas para MACos
```

## Rodando (Android, Windows)
1. Inicie o emulador Android ou conecte um dispositivo.
2. Inicie Metro:
```bash
yarn start
# ou
npm run start
```
3. Em outro terminal, rode o app:
```bash
npx react-native run-android
```

## Estrutura principal do projeto
- App.tsx — ponto de entrada (aqui está o NotifierWrapper)
- src/
  - views/ — telas e seus hooks/services (ex.: home, register)
  - navigation/ — rotas e navegação
  - services/storage/ — wrapper para armazenamento seguro (getSecureItem / setSecureItem)
  - models/ — tipos (User, SecurePassword, ...)
  - components/ — componentes reutilizáveis

## Scripts úteis (package.json)
- start (inicia Metro)
- android / ios (se presentes) — build e execução por plataforma

Exemplo:
```bash
yarn start
yarn android
```

# Fluxos do projeto

## Tela inicial

![alt text](./src/assets/image.png)

## Tela de cadastro

![alt text](./src/assets/image-1.png)

## Tela de login

![alt text](./src/assets/image-2.png)

## Tela principal(Sem registros)

![alt text](./src/assets/image-3.png)

## Tela principal - Modal de cadastro

![alt text](./src/assets/image-5.png)

## Tela principal(Com registros)

![alt text](./src/assets/image-4.png)

## Tela principal - Modal de visualização de senha cadastrada

### Autenticação de senha de acesso

![alt text](./src/assets/image-6.png)

### Visualização de senha cadastrada

![alt text](./src/assets/image-9.png)

## Tela principal - Modal de exclusão de senha cadastrada

![alt text](./src/assets/image-8.png)

## Licença
Projeto de estudo — adaptar conforme necessidade / política da instituição.
