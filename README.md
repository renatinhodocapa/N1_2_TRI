N1 – 2º Trimestre de Programação Mobile | Gerenciamento de Estoque

Aplicativo desenvolvido com React Native e Expo para cadastro, visualização e remoção de itens em estoque.

Como executar o aplicativo:

Primeiramente, instale o aplicativo Expo Go em seu celular.

Em seguida, abra um terminal na pasta do projeto e execute os comandos abaixo:

npm install

npx expo start

Após executar o segundo comando, será exibido um QR Code. Abra o Expo Go, escaneie o código e o aplicativo será iniciado.

Perguntas:

O que é o useEffect e qual é o seu papel no ciclo de vida de um componente?

O useEffect é um Hook do React responsável por executar efeitos colaterais após a renderização de um componente. Ele permite realizar tarefas como chamadas de API, manipulação de eventos e atualizações externas, substituindo os métodos de ciclo de vida utilizados em componentes de classe.

Como funciona o array de dependências e o que acontece quando ele é deixado vazio ([])?

O array de dependências determina quando o efeito deve ser executado novamente. Sempre que algum dos valores presentes nele for alterado, o useEffect será reexecutado. Quando o array é deixado vazio ([]), o efeito é executado apenas uma vez, logo após a primeira renderização do componente.