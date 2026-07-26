import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";
import { RadioButton } from "react-native-paper";


export default function MyModal() {
  const handleOnRadioSelect = (props) => {
    console.log(props)
    //store.information[store.day.date]?.avatarNo = radioNo;
  }
  const getRadioNo = () => {
    return store.information[store.day.date]?.avatarNo
  }

  return (
    <Modal
      visible={store.day?.dayPressed}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.popup}>

          <Text style={styles.title}>Choose Avatar</Text>

          <RadioButton.Group
            onValueChange={handleOnRadioSelect}
            value={getRadioNo}
          >
            <View style={styles.row}>
              <RadioButton value="1" />
              <Text>Avatar 1</Text>
            </View>

            <View style={styles.row}>
              <RadioButton value="2" />
              <Text>Avatar 2</Text>
            </View>

            <View style={styles.row}>
              <RadioButton value="3" />
              <Text>Avatar 3</Text>
            </View>

            <View style={styles.row}>
              <RadioButton value="4" />
              <Text>Avatar 4</Text>
            </View>

            <View style={styles.row}>
              <RadioButton value="5" />
              <Text>Avatar 5</Text>
            </View>

            <View style={styles.row}>
              <RadioButton value="6" />
              <Text>Avatar 6</Text>
            </View>
          </RadioButton.Group>

          <Pressable
            style={styles.button}
            onPress={() => { store.day.dayPressed = false }}
          >
            <Text style={{ color: "white" }}>OK</Text>
          </Pressable>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  popup: {
    width: 300,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
  },
});