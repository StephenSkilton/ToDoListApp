import { useEffect, useState } from "react";
import { StyleSheet, Text, View,Button, TouchableOpacity } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import Ionicons from "react-native-vector-icons/Ionicons";
import { loadData,saveData } from "../Components/appData";


export default function Home({navigation,route}) {
  var styles =require('../Components/Style')
  const [tasks, setTasks] = useState([]);
  useEffect(()=>{
    const firstLoad=async()=>{
      const data=await loadData()
      setTasks(data.tasks)
    }
    firstLoad()
  },[])

  useEffect(()=>{

      saveData({tasks})
    
    
  },[tasks])

 
  const [expandedTask, setExpandedTask] = useState(null);
  const Task=({task,cmp,del})=>{
    const{id,title,text,completed}=task
    const toggleExpand = () => {
      setExpandedTask(prevId => (prevId === id ? null : id)); 
    };
  
    return (
      <View style={styles.expandedContainer}>
      
        <TouchableOpacity onPress={toggleExpand}style={{flexDirection:'row',justifyContent:'space-between'}}>
          <Text style={styles.titleText}>{title}{completed &&"(Done)"}</Text>
          <Ionicons
            name={expandedTask === id ? "caret-up-outline" : "caret-down-outline"}
            size={20}
            color="white"
            style={styles.caretIcon}
          />
        </TouchableOpacity>
       
       
        {expandedTask === id && (
          <View >
            <Text>{text}</Text>
            <View style={styles.fixToText}>
            {!completed && (
  <TouchableOpacity onPress={() => cmp(id)}>
    <Ionicons
      name="checkmark-outline"
      size={25}
      color={"green"}
      style={{ marginHorizontal: 20 }}
    />
  </TouchableOpacity>
)}
              <TouchableOpacity  onPress={() => del(id)} ><Ionicons name="close-outline" size={25} color={"red"} style={{marginHorizontal:20}}></Ionicons></TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    );
  }
  




 
  
  const deleteTask = (id) =>{
    setTasks(ts=>ts.filter(t=>t.id!=id || !t.completed))
  }
  const completeTask=(id)=>{
    setTasks(ts=>{
      const nts=ts.map(t=>{
        const nt ={...t}
        if(t.id===id)
          nt.completed=true
        return nt
      })
      return nts
    })
  }
  const navigateToAdd = () =>{navigation.navigate("Add");};
  
  
  return (
   
    <View style = {styles.container}>
      <View style = {styles.title}>
        <Text style={styles.text}>My TodoList</Text>
      </View>
      
        
    <View style={styles.container}>
                 <FlatList   
                 data={tasks}
                 renderItem={({item})=><Task task={item} cmp={completeTask} del= {deleteTask}/>}
                    keyExtractor={(task)=>task.id}
                    />
                  </View>
      <TouchableOpacity style={styles.button} onPress={navigateToAdd}>
      <Ionicons name="add-circle-outline" size={30} color={"white"}></Ionicons>
      <Text style={styles.buttonText}>Add New Todo</Text>
      </TouchableOpacity>
    </View>
    
    
  );
  
}


