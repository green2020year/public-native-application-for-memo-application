import React, { memo, useState } from "react";
import { Pressable, Alert, Modal, Image, ImageBackground, View, Text, StyleSheet } from "react-native";
import { Calendar } from "react-native-calendars";
import { RadioButton } from "react-native-paper";
import GlobalState from 'react-global-state-management';
const calendarState = GlobalState({
  memo: {
    images: {
      1: require("../../assets/1.jpg"),
      2: require("../../assets/2.jpg"),
      3: require("../../assets/3.jpg"),
      4: require("../../assets/4.png"),
      5: require("../../assets/5.png"),
      6: require("../../assets/6.png"),
    },    // selected portion
    selectedDay: {
      dayPressed: false,
      date: "",
      avatarNo: 0,
      avatarImage: null,
      memo: ""
    },
    calendar: {
      /*
      "2026-07-26":{
        "avatarNo": 2,
        "avatarImage": require("../../assets/1.jpg")
        "memo": "..."
      }
      */
    }

  }
});
export default function CalendarScreen() {
  calendarState.hook("memo")
  return (
    <View style={styles.container}>
      <Calendar
        dayComponent={({ date }) => (
          <Pressable onPress={() => {
            // assign pressed flag to true against any day
            calendarState.memo.selectedDay.dayPressed = true;
            calendarState.memo.selectedDay.date = date.dateString;
          }}>
            <ImageBackground source={calendarState.memo.calendar[date.dateString]?.avatarImage} style={{ width: 50, height: 50, }}>
              <Text style={{ textAlign: "center" }}>{date.day}</Text>
            </ImageBackground>
          </Pressable>
        )}
      />
      <MyModal />
    </View>
  );
}

function handleOnRadioClickChange(avatarNo) {
  console.log(avatarNo)
  let avatar_ = ""
  switch (avatarNo) {
    case "1": avatar_ = require("../../assets/1.jpg"); break;
    case "2": avatar_ = require("../../assets/2.jpg"); break;
    case "3": avatar_ = require("../../assets/3.jpg"); break;
    case "4": avatar_ = require("../../assets/4.png"); break;
    case "5": avatar_ = require("../../assets/5.png"); break;
    case "6": avatar_ = require("../../assets/6.png"); break;
    default: avatar_ = null; break;
  }
  // slected portion
  calendarState.memo.selectedDay.avatarNo = avatarNo;
  calendarState.memo.selectedDay.avatarImage = avatar_;
}

function update() {
  calendarState.memo.selectedDay.dayPressed = false
  // add into global portion
  if (calendarState.memo.calendar[calendarState.memo.selectedDay.date]) {
    calendarState.memo.calendar[calendarState.memo.selectedDay.date].avatarNo = calendarState.memo.selectedDay.avatarNo;
    calendarState.memo.calendar[calendarState.memo.selectedDay.date].avatarImage = calendarState.memo.selectedDay.avatarImage
    calendarState.memo.calendar[calendarState.memo.selectedDay.date].memo = "";
  } else {
    calendarState.memo.calendar[calendarState.memo.selectedDay.date] = {}
    calendarState.memo.calendar[calendarState.memo.selectedDay.date].avatarNo = calendarState.memo.selectedDay.avatarNo
    calendarState.memo.calendar[calendarState.memo.selectedDay.date].avatarImage = calendarState.memo.selectedDay.avatarImage
    calendarState.memo.calendar[calendarState.memo.selectedDay.date].memo = "";
  }
}

function MyModal() {
  return (
    <Modal
      visible={calendarState.memo.selectedDay.dayPressed}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.popup}>

          <Text style={styles.title}>Choose Avatar</Text>

          <RadioButton.Group
            onValueChange={value => { handleOnRadioClickChange(value) }}
            value={calendarState.memo.calendar[calendarState.memo.selectedDay.date]?.avatarNo || calendarState.memo.selectedDay.avatarNo}
          >
            <View style={styles.row}>
              <RadioButton value="1" />
              <Image source={calendarState.memo.images[1]} style={{ width: 50, height: 50, }} />
            </View>

            <View style={styles.row}>
              <RadioButton value="2" />
              <Image source={calendarState.memo.images[2]} style={{ width: 50, height: 50, }} />
            </View>

            <View style={styles.row}>
              <RadioButton value="3" />
              <Image source={calendarState.memo.images[3]} style={{ width: 50, height: 50, }} />
            </View>

            <View style={styles.row}>
              <RadioButton value="4" />
              <Image source={calendarState.memo.images[4]} style={{ width: 50, height: 50, }} />
            </View>

            <View style={styles.row}>
              <RadioButton value="5" />
              <Image source={calendarState.memo.images[5]} style={{ width: 50, height: 50, }} />
            </View>

            <View style={styles.row}>
              <RadioButton value="6" />
              <Image source={calendarState.memo.images[6]} style={{ width: 50, height: 50, }} />
            </View>
          </RadioButton.Group>

          <Pressable
            style={styles.button}
            onPress={() => { update() }}
          >
            <Text style={{ color: "white" }}>OK</Text>
          </Pressable>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  text: {
    fontSize: 18,
    padding: 20,
  },
  dayContainer: {
    width: 42,
    height: 42,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    position: "absolute",
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  dayText: {
    position: "absolute",
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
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