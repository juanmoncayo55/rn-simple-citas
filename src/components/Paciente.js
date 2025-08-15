import React, { Component } from 'react'
import { Text, View, StyleSheet, Pressable } from 'react-native'
import { formatearFecha } from "../helpers/";

export default function Paciente({item, setModalVisible, setPaciente, pacienteEditar, pacienteEliminado, setModalPaciente}){
    const {id, paciente, fecha} = item
    
    

    return (
        <Pressable
            onLongPress={() => {
                setModalPaciente(true)
                setPaciente(item)
            }}
        >
            <View style={styles.contenedor}>
                <Text style={styles.label}>Paciente:</Text>
                <Text style={styles.texto}>{paciente}</Text>
                <Text style={styles.fecha}>{ formatearFecha(fecha) }</Text>
                <View style={styles.contenedorBotones}>
                    <Pressable style={[styles.btn, styles.editarBtn]} onLongPress={() => {
                        pacienteEditar(id)
                        setModalVisible(true)
                    }}>
                        <Text style={styles.btnText}>Editar</Text>
                    </Pressable>
                    <Pressable style={[styles.btn, styles.eliminarBtn]} onLongPress={() => {
                        pacienteEliminado(id)
                    }}>
                        <Text style={styles.btnText}>Eliminar</Text>
                    </Pressable>
                </View>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        backgroundColor: "#FFF",
        padding: 20,
        borderBottomColor: "#94A3B8",
        borderBottomWidth: 1
    },
    label: {
        color: "#374151",
        textTransform: "uppercase",
        fontWeight: "700",
        marginBottom: 10
    },
    texto: {
        color: "#6D28D9",
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 10
    },
    fecha: {
        color: "#374151"
    },
    contenedorBotones:{
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20
    },
    btn:{
        paddingVertical: 5,
        paddingHorizontal: 20,
        borderRadius: 5
    },
    editarBtn:{
        backgroundColor: "#F59E0B"
        
    },
    eliminarBtn:{
        backgroundColor: "#EF4444"
    },
    btnText:{
        fontSize: 12,
        color: "#FFF",
        textTransform: "uppercase",
        fontWeight: "700"
    }
})
