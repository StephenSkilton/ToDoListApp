import { StyleSheet, Text, View,Button } from "react-native";


export default function Home() {
    
    return (
     
      <View style = {styles.container}>
        <View style = {styles.title}> <Text style = {styles.text} > My Todo List </Text></View>
       <View style={styles.container}>
       
        <View style = {styles.box} ><Text style={styles.boxText}> Buy Milk </Text></View>
        <View style = {styles.box}><Text style={styles.boxText}> Buy Bread </Text></View>
        <View style = {styles.box}><Text style={styles.boxText}> Buy Eggs </Text></View>
            
        
        </View>
        <Button title="Add new Todo"/>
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
  });