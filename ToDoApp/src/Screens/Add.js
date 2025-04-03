import { StyleSheet, Text, View,Button,textarea,TouchableOpacity, Alert } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import { useState,useEffect } from "react";
import { FlatList } from "react-native-gesture-handler";
import Ionicons from "react-native-vector-icons/Ionicons";
import { saveData,loadData } from "../Components/appData";






export default function Add({navigation}) {
  const navigateToHome = () => {
    navigation.navigate("Home");
  };
  var styles =require('../Components/Style')
  const [text,setText]=useState('')
  const [title,setTitle]=useState('')
  const [tasks,setTasks]=useState([])

  useEffect(()=>{
      const firstLoad=async()=>{
        const data=await loadData()
        setTasks(data.tasks)
      }
      firstLoad();
    },[])

  useEffect(()=>{
    if (tasks.length>0){
      saveData({tasks})
    }
    
  },[tasks])

  const addText=()=>{
    if(text==='' || title ==='') return(
      Alert.alert(
        "Incomplete",
        "Please ensure all fields have been completed",
        [{
          text:'Ok',
          style:'cancel'
        }]
      )
    )
      const maxid=tasks.reduce((a,t)=>a<t.id?t.id:a,0)
      console.log("maxid: ",maxid)
      setTasks(tasks=>[...tasks,{id:maxid+1,title,text,completed:false}])
      setTitle('')
      setText('')
      Alert.alert(
        "Save Succesful",
        "A new To-do has been successfuly added",
        [{
          text:'Ok',
          style:'cancel'
        }]
      )
      
      console.log(tasks)
      
   }
    return (
      
      <View style = {styles.container}>
      <View style = {styles.title}> 
        <Text style = {styles.text} > Add New Todo </Text>
        </View>
      <View style = {styles.TextContainer}>
        <Text style={styles.text1}>Title</Text> 
        <TextInput style={styles.input} value={title} onChangeText={setTitle} />
      
            <Text style={styles.text1}>Description</Text>
            <TextInput style={styles.textarea}  
            multiline = {true}  
            value={text}
            onChangeText={setText}
            ></TextInput>
            
      
      </View>
      <View style={styles.container}>
      
     </View>
     <View style={styles.addFixToText}>
         <TouchableOpacity style={styles.saveButton} onPress={navigateToHome}>
                <Ionicons name="backspace-outline" size={15} color={"white"}></Ionicons>
                <Text style={styles.buttonText}>Back</Text>
                </TouchableOpacity>
           <TouchableOpacity style={styles.saveButton}  onPress={addText}>
                  <Ionicons name="save-outline" size={15} color={"white"}></Ionicons>
                  <Text style={styles.buttonText}>Save</Text>
                  </TouchableOpacity>
      </View>
      </View>
      
    );
}










