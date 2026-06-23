import { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const tabs = createBottomTabNavigator();

function Cadastro({ cadastroitem }) {
  const [titulo, mudatitulo] = useState('');
  const [ano, mudaano] = useState('');
  const [genero, mudagenero] = useState('');
  const [diretor, mudadiretor] = useState('');
  const [msgerro, mudamsgerro] = useState('');

  const limpacampos = () => {
    mudatitulo('');
    mudaano('');
    mudagenero('');
    mudadiretor('');
  };

  const salvacadastro = () => {
    if (
      !titulo.trim() ||
      !ano.trim() ||
      !genero.trim() ||
      !diretor.trim()
    ) {
      mudamsgerro(
        'Preencha todos os campos antes de cadastrar.'
      );
      return;
    }

    mudamsgerro('');

    cadastroitem({
      id: Date.now().toString(),
      titulo: titulo.trim(),
      ano: ano.trim(),
      genero: genero.trim(),
      diretor: diretor.trim(),
    });

    limpacampos();
  };

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>
        Cadastro de Filmes
      </Text>

      <Text style={estilos.textoerro}>
        {msgerro}
      </Text>

      <TextInput
        style={estilos.container}
        placeholder="Título do Filme"
        value={titulo}
        onChangeText={mudatitulo}
      />

      <TextInput
        style={estilos.container}
        placeholder="Ano de Lançamento"
        value={ano}
        onChangeText={mudaano}
        keyboardType="numeric"
      />

      <TextInput
        style={estilos.container}
        placeholder="Gênero"
        value={genero}
        onChangeText={mudagenero}
      />

      <TextInput
        style={estilos.container}
        placeholder="Diretor"
        value={diretor}
        onChangeText={mudadiretor}
      />

      <TouchableOpacity
        style={estilos.botao}
        onPress={salvacadastro}
      >
        <Text style={estilos.textobotao}>
          Cadastrar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function Filmes({ itens, apagaitem }) {
  const mostraitem = ({ item }) => (
    <View style={estilos.container}>
      <Text>{item.titulo}</Text>

      <Text>
        Ano: {item.ano}
      </Text>

      <Text>
        Gênero: {item.genero}
      </Text>

      <Text>
        Diretor: {item.diretor}
      </Text>

      <TouchableOpacity
        style={estilos.container}
        onPress={() => apagaitem(item.id)}
      >
        <Text>Remover</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>
        Filmes Cadastrados
      </Text>

      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        renderItem={mostraitem}
        ListEmptyComponent={
          <Text style={estilos.textovazio}>
            Nenhum filme cadastrado.
          </Text>
        }
        contentContainerStyle={
          itens.length === 0
            ? estilos.listavazia
            : estilos.lista
        }
      />
    </View>
  );
}

function Resumo({ itens }) {
  const totalfilmes = itens.length;

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>
        Resumo dos Filmes
      </Text>

      <View style={estilos.container}>
        <Text>
          Filmes cadastrados: {totalfilmes}
        </Text>
      </View>
    </View>
  );
}

export default function App() {
  const [itens, mudaitens] = useState([]);

  useEffect(() => {
    console.log(
      'Lista de filmes atualizada:',
      itens
    );
  }, [itens]);

  const cadastroitem = (itemnovo) => {
    mudaitens((estadoatual) => [
      ...estadoatual,
      itemnovo,
    ]);
  };

  const apagaitem = (iditem) => {
    mudaitens((estadoatual) =>
      estadoatual.filter(
        (item) => item.id !== iditem
      )
    );
  };

  return (
    <NavigationContainer>
      <tabs.Navigator
        screenOptions={{
          headerTitleAlign: 'center',
        }}
      >
        <tabs.Screen name="Cadastro">
          {() => (
            <Cadastro
              cadastroitem={cadastroitem}
            />
          )}
        </tabs.Screen>

        <tabs.Screen name="Filmes">
          {() => (
            <Filmes
              itens={itens}
              apagaitem={apagaitem}
            />
          )}
        </tabs.Screen>

        <tabs.Screen name="Resumo">
          {() => (
            <Resumo itens={itens} />
          )}
        </tabs.Screen>
      </tabs.Navigator>
    </NavigationContainer>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ffffff',
  },

  titulo: {
    fontSize: 20,
    marginBottom: 12,
  },

  container: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  botao: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },

  textobotao: {
    color: '#000000',
  },

  lista: {
    paddingBottom: 12,
  },

  listavazia: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  textovazio: {
    textAlign: 'center',
  },

  textoerro: {
    minHeight: 20,
    marginBottom: 12,
  },
});