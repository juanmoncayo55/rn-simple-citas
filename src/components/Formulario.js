import React, {useState, useEffect} from 'react';
import { Modal, Text, SafeAreaView, StyleSheet, TextInput, View, ScrollView, Pressable, Alert } from 'react-native';
import DatePicker, {DateTimePickerEvent} from '@react-native-community/datetimepicker';

export default function Formulario({modalVisible, setPacientes, pacientes, paciente: pacienteObj, setPaciente: setPacienteApp, cerrarModal}) {

  const [id, setID] = useState('')
  const [paciente, setPaciente] = useState('')
  const [propietario, setPropietario] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [fecha, setFecha] = useState(new Date())
  const [sintomas, setSintomas] = useState('')
  const [show, setShow] = useState(false)

  useEffect(() => {
    console.log("Desde el useeffect de formulario")
    if(Object.keys(pacienteObj).length > 0){
      setID(pacienteObj.id)
      setPaciente(pacienteObj.paciente)
      setPropietario(pacienteObj.propietario)
      setEmail(pacienteObj.email)
      setTelefono(pacienteObj.telefono)
      setFecha(pacienteObj.fecha)
      setSintomas(pacienteObj.sintomas)
    }
  }, [pacienteObj]) //Recordar que cuando se pasa algo en los corchetes quiere decir siempre y cuando se actualice o se cambie el valor de lo que esta dentro de los parentesis se ejecutara useEffect

  const handleCita = () => {
    //validar
    if([paciente, propietario, email, fecha, sintomas].includes('')){
      Alert.alert(
        "Error",
        "Todos los campos son obligatorios"
      )

      return
    }

    const nuevoPaciente = {
      paciente,
      propietario,
      email,
      telefono,
      fecha,
      sintomas
    }

    if(id){
      //Se edita el paciente
      nuevoPaciente.id = id

      const pacientesActualizados = pacientes.map(pacienteState => pacienteState.id === nuevoPaciente.id
        ? nuevoPaciente : pacienteState
      )

      setPacientes(pacientesActualizados)
      setPacienteApp({})

    }else{
      //Se añade el paciente
      nuevoPaciente.id = Date.now()
      setPacientes([...pacientes, nuevoPaciente])
    }

    cerrarModal()

    setID("")
    setPaciente("")
    setPropietario("")
    setEmail("")
    setTelefono("")
    setFecha(new Date())
    setSintomas("")
  }

  const actionDate = (value) => setShow(value)
  //console.log("Show de el calendario: ", show)
  const setDate = (event, date) =>  {
    setFecha(date)
    actionDate(false)
  }

  return (
    <Modal animationType="slide" visible={modalVisible}>
        <SafeAreaView style={styles.contenido}>
          <ScrollView>
            <Text style={styles.titulo}>{pacienteObj.id ? "Editar" : "Nueva"} {""}
              <Text style={styles.tituloBold}>Cita</Text>
            </Text>

            <Pressable style={styles.btnCancelar} onPress={() => {
              cerrarModal()
              setID("")
              setPacienteApp({})
              setPaciente("")
              setPropietario("")
              setEmail("")
              setTelefono("")
              setFecha(new Date())
              setSintomas("")
            }}>
              <Text style={styles.btnTextoCancelar}>X Cancelar</Text>
            </Pressable>

            <View style={styles.campo}>
              <Text style={styles.label}>Nombre Paciente:</Text>
              <TextInput
                style={styles.input}
                placeholder="Nombre Paciente"
                placeholderTextColor={"#666"}
                value={paciente}
                onChangeText={setPaciente} />
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Nombre Propietario:</Text>
              <TextInput
                style={styles.input}
                placeholder="Nombre Propietario"
                placeholderTextColor={"#666"}
                value={propietario}
                onChangeText={setPropietario} />
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Email Propietario:</Text>
              <TextInput
                style={styles.input}
                placeholder="Email Propietario"
                placeholderTextColor={"#666"}
                keyboardType='email-address'
                value={email}
                onChangeText={setEmail} />
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Teléfono Propietario:</Text>
              <TextInput
                style={styles.input}
                placeholder="Teléfono Propietario"
                placeholderTextColor={"#666"}
                keyboardType='number-pad'
                value={telefono}
                maxLength={10}
                onChangeText={setTelefono} />
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Fecha Alta:</Text>
                <Pressable onPress={() => actionDate(true)}>
                  <Text style={styles.textFecha}>Abrir Calendario</Text>
                </Pressable>
                {show ?<DatePicker
                  value={fecha}
                  mode="date"
                  display="spinner"
                  locale="es-CO"
                  testID="datePicker"
                  onChange={setDate}
                /> : null}
            </View>

            <View style={styles.campo}>
              <Text style={styles.label}>Síntomas:</Text>
              <TextInput
                style={[styles.input, styles.sintomasInput]}
                placeholder="Síntomas Paciente"
                placeholderTextColor={"#666"}
                value={sintomas}
                onChangeText={setSintomas}
                multiline={true}
                numberOfLines={4} />
            </View>


            <Pressable style={styles.btnNuevaCita} onPress={handleCita}>
              <Text style={styles.btnTextoNuevaCita}>{pacienteObj.id ? "Editar" : "Agregar"} Paciente</Text>
            </Pressable>


          </ScrollView>
        </SafeAreaView>
    </Modal>
  );
}


const styles = StyleSheet.create({
  contenido: {
    backgroundColor: "#6D28D9",
    flex: 1,
    height: "100%"
  },
  titulo: {
    fontWeight: "600",
    textAlign: "center",
    fontSize: 30,
    marginTop: 30,
    color: "#FFF"
  },
  tituloBold: {
    fontWeight: "900"
  },
  btnCancelar: {
    marginVertical: 30,
    backgroundColor: "#5827A4",
    marginHorizontal: 30,
    padding: 15,
    borderRadius: 10
  },
  btnTextoCancelar: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "900",
    fontSize: 16,
    textTransform: "uppercase"
  },
  campo: {
    marginHorizontal: 30,
    marginBottom: 10,
    marginTop: 30
  },
  label: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFF",
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10
  },
  sintomasInput:{
    height: 100,
    textAlignVertical: "top"
  },
  textFecha:{
    color: "#FFF",
    fontSize: 18,
    padding: 10,
    backgroundColor: "#5a1fb5",
    borderRadius: 10
  },
  btnNuevaCita: {
    marginVertical: 50,
    marginHorizontal: 30,
    backgroundColor: "#F59E0B",
    paddingVertical: 15,
    borderRadius: 10
  },
  btnTextoNuevaCita: {
    textAlign: "center",
    color: "#5827A4",
    textTransform: "uppercase",
    fontWeight: "900",
    fontSize: 16
  }
})