import React, {useState } from 'react';
import {
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  Alert,
  Modal,
  ScrollView
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import Formulario from './src/components/Formulario';
import Paciente from './src/components/Paciente';
import InformacionPaciente from './src/components/InformacionPaciente';

function App(){

  // Los hooks se colocan en la parte superios
  //const [clientes, setClientes] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [modalPaciente, setModalPaciente] = useState(false)
  const [pacientes, setPacientes] = useState([])
  const [paciente, setPaciente] = useState({})

  const pacienteEditar = (id) => { //En esta funcion mando el id del paciente a editar
    const pacienteEditar = pacientes.filter(paciente => paciente.id === id) //Aqui filtro dentro de todo el arreglo de pacientes

    setPaciente(pacienteEditar[0]) //Aqui extraigo el primer objeto que es donde esta la informacion del paciente
  }

  const pacienteEliminado = (id) => {
    //console.log("Eliminando: ", id)
    Alert.alert(
      "¿Deseas Eliminar un Paciente?",
      "Si eliminas un paciente no se volverá a recuperar.",
      [
        {"text": "Cancelar"},
        {"text": "Confirmar", onPress: () => {
          const pacientesActualizados = pacientes.filter( pacientesState => pacientesState.id !== id )
          setPacientes( pacientesActualizados )
        }}
      ]
    )
  }

  const cerrarModal = () => {
    setModalVisible(false)
  }

  return (
   <SafeAreaProvider>
   <SafeAreaView style={styles.container}>
     <Text style={styles.titulo}>Administrador de citas {""}
       <Text style={styles.tituloBold}>Veterinaria</Text>
     </Text>
     <Pressable onPress={() => setModalVisible(!modalVisible)} style={styles.btnNuevaCita}>
       <Text style={styles.btnTextoNuevaCita}>Nueva cita</Text>
      </Pressable>

      {pacientes.length == 0 ?
        <Text style={styles.noPacientes}>No hay Pacientes aún</Text> :
        <FlatList
          style={styles.listado}
          data={pacientes}
          keyExtractor={(item) => item.id}
          renderItem={({item}) => {
            return(
              <Paciente
                item={item}
                setModalVisible={setModalVisible}
                setPaciente={setPaciente}
                pacienteEditar={pacienteEditar}
                pacienteEliminado={pacienteEliminado}
                setModalPaciente={setModalPaciente} />
            )
          }}
        />
      }

      {modalVisible && (
        <Formulario
          modalVisible={modalVisible}
          cerrarModal={cerrarModal}
          setPacientes={setPacientes}
          pacientes={pacientes}
          paciente={paciente}
          setPaciente={setPaciente}
        />
      )}
      <Modal
        visible={modalPaciente}
        animationType='fade'
      >
        <InformacionPaciente
          paciente={paciente}
          setPaciente={setPaciente}
          setModalPaciente={setModalPaciente}
        />
      </Modal>
   </SafeAreaView>
   </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F3F4F6",
    flex: 1,
    height: "100%"
  },
  titulo: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: "600",
    color: "#374151"
  },
  tituloBold: {
    fontWeight: "900",
    color: "#6D28D9"
  },
  btnNuevaCita: {
    backgroundColor: "#6D28D9",
    padding: 15,
    marginTop: 30,
    marginHorizontal: 20,
    borderRadius: 10
  },
  btnTextoNuevaCita: {
    textAlign: "center",
    color: "#FFF",
    fontSize: 18,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  noPacientes: {
    fontSize: 24,
    fontWeight: "600",
    marginTop: 40,
    textAlign: "center"
  },
  listado: {
    marginTop: 50,
    marginHorizontal: 30
  }
})

export default App;
