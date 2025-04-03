import { StyleSheet, Text, View,Button, TouchableOpacity } from "react-native";

'use strict';

var React = require('react-native');

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      alignItems: "left",
      justifyContent: "top",
      
    },

    buttons:{
      
      alignItems:'right'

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
      backgroundColor: "#02ccc5",
      padding: 10,
      borderRadius: 5,
      marginVertical: 5,
      width:'100%',
      
      },
      buttonText: {
      color: "#fff",
      fontSize: 16,
      marginLeft: 10,
      },
      listContainer:{
        width:'80%',
        height:100,
        borderWidth:1,
        borderColor:'black',
        padding:5
      },
      
      fixToText:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        justifyContent:'center',
        alignItems:'center',
      
      },
      expandedContainer:{
        margin:10,
      backgroundColor: "#02ccc5",
      alignItems: "left",
      justifyContent: 'space-between',
      borderRadius:5
     
      },
      input:{
        width:"90%",
        borderWidth:1,
        justifyContent: "center",
        textAlignVertical: 'top',
        alignItems: "center",
        padding:5,
        borderRadius:5
      },
      textarea:{
        width:"90%",
        minHeight:100,
        borderWidth:1,
        justifyContent: "top",
        textAlignVertical: 'top',
        alignItems: "center",
        padding:10,
        borderRadius:5
      },
      saveButton:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#02ccc5",
        padding: 10,
        borderRadius: 5,
        marginVertical: 5,
        width:"45%",
        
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
        addFixToText:{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: "center",      
            padding:30
          },
          TextContainer: {
            flex: 1,
            backgroundColor: "#fff",
            alignItems: "left",
            justifyContent: "top",
            padding:10
            
          },

  
  });

  module.exports = styles;