import { StyleSheet, Text, View,Button, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";


export default function Home({navigation}) {
  const navigateToAdd = () =>{navigation.navigate("Add");};
  return (
      
    <View style = {styles.container}>
      <View style = {styles.title}>
        <Text style={styles.text}>My TodoList</Text>
      </View>
     <View style={styles.container}>
     
      <View style = {styles.box} ><Text style={styles.boxText}> Buy Milk </Text></View>
      <View style = {styles.box}><Text style={styles.boxText}> Buy Bread </Text></View>
      <View style = {styles.box}><Text style={styles.boxText}> Buy Eggs </Text></View>
     
      </View>
      <TouchableOpacity style={styles.button} onPress={navigateToAdd}>
      <Ionicons name="add-circle-outline" size={30} color={"white"}></Ionicons>
      <Text style={styles.buttonText}>Add New Todo</Text>
      </TouchableOpacity>
    </View>
    
    
  );
  
}


const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      alignItems: "left",
      justifyContent: "top",
      
    },
    title: {
      backgroundColor: "#fff",
      alignItems: "center",
      justifyContent: "top",
      
    },
    table: {
      flex: 1,
      backgroundColor: "#ccc",
      justifyContent: "center",
      alignItems: "center",
      margin: 10,
    },
    
    box: {
      width: 400,
      height: 30,
      borderWidth: 2,
      borderColor: "white",
      backgroundColor: "#0693E3",
      justifyContent: "left",
      alignItems: "left",
      borderRadius:10,

    },
    text: {
      fontSize: 25,
      fontWeight: "bold",
      color: "black",
      justifyContent: "center",
      alignItems: "center",
    },

    boxText: {
      color:"white",
    },
    button: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#0693E3",
      padding: 10,
      borderRadius: 5,
      marginVertical: 5,
      },
      buttonText: {
      color: "#fff",
      fontSize: 16,
      marginLeft: 10,
      },
  
  });