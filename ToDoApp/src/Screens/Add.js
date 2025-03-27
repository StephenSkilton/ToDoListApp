import { StyleSheet, Text, View,Button,textarea,TouchableOpacity } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import Ionicons from "react-native-vector-icons/Ionicons";



export default function Add({navigation}) {
  const navigateToHome = () =>{navigation.navigate("Home");};
    
    return (
      
      <View style = {styles.container}>
      <View style = {styles.title}> 
        <Text style = {styles.text} > Add New Todo </Text>
        </View>
      <View style = {styles.TextContainer}>
        <Text style={styles.text1}>Title</Text> 
        <TextInput style={styles.input}/>
 
            <Text style={styles.text1}>Description</Text>
            <TextInput style={styles.textarea}  
            multiline = {true}
            numberOfLines={4}  ></TextInput>
        
      </View>
      <View style={styles.container}>
      
     </View>
     <View style={styles.fixToText}>
         <TouchableOpacity style={styles.button} onPress={navigateToHome}>
                <Ionicons name="backspace-outline" size={15} color={"white"}></Ionicons>
                <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
           <TouchableOpacity style={styles.button}>
                  <Ionicons name="save-outline" size={15} color={"white"}></Ionicons>
                  <Text style={styles.buttonText}>Save</Text>
                  </TouchableOpacity>
      </View>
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

    TextContainer: {
      flex: 1,
      backgroundColor: "#fff",
      alignItems: "left",
      justifyContent: "top",
      alignItems: "left",
      padding:10,
    },
    input:{
        width:"90%",
        borderWidth:1,
        justifyContent: "center",
      },
      textarea:{
        width:"90%",
        height:100,
        borderWidth:1,
        justifyContent: "top",
        textAlignVertical: 'top',
        alignItems: "center",
      },

      fixToText:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: "center",
       
        padding:30
      },
      button:{
        width:"45%",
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

        text1:{
          padding:5,
          fontWeight: "bold",
        },
  });