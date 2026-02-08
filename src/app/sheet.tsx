import { StyleSheet, Text, View } from "react-native";

export default function Sheet() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is a sheet!</Text>
      <Text>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec dapibus
        ante quis imperdiet viverra. Nulla eget magna quis dui fringilla
        facilisis vitae eleifend turpis. In in tincidunt augue, ac lacinia ex.
        Sed sed ante eros. Proin ultrices turpis quam, et convallis mi varius
        maximus. Vestibulum laoreet feugiat orci, eu pretium elit lacinia quis.
        Quisque fermentum augue vitae nulla facilisis, vitae viverra elit
        accumsan. Nunc fermentum vestibulum enim. Proin eget dictum ligula, eget
        sollicitudin sapien.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
    // padding: 20,
    backgroundColor: "#fefefe",
  },
  text: {
    fontSize: 20,
  },
});
