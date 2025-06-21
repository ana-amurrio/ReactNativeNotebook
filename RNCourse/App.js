import { Button, StyleSheet, Text, TextInput, View, ScrollView, FlatList } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';

export default function App() {
  /*
  you type and it saves text into "enteredGoalText", once you tap button, it saves the input into an array
  the array is then accessed to display the content using map to iter. 
  */

  const [courseGoals, setCourseGoals] = useState([]);
  const [modalIsVisible, setModalIsVisible] = useState(false);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  function addGoalHandler(enteredGoalText) { //creates a list of goals by trans. all items and appending new item
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      { text: enteredGoalText, id: Math.random().toString() },
    ]);
    toggleModal();
  }
  function deleteGoalHandler(id) {
    setCourseGoals((currGoals) => {
      return currGoals.filter((goal) => goal.id !== id);//iter through arr and adds each item except item to be deleted
    });
  }

  function toggleModal() {
    setModalIsVisible((prev) => !prev);
  }

  return (
    <>
      <StatusBar style='light'/>
      <View style={styles.appContainer}>
        <Button title='Add new goal' color={"#a065ec"} onPress={startAddGoalHandler} />
        <GoalInput onAddGoal={addGoalHandler} isVisible={modalIsVisible} onCancel={toggleModal} />
        <View style={styles.goalsContainer}>
          <FlatList
            data={courseGoals}
            renderItem={(itemData) => {
              return (
                <GoalItem text={itemData.item.text} onDelete={deleteGoalHandler} id={itemData.item.id} />
              );
            }}
          />
        </View>

      </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#1e085a',
  },

  goalsContainer: {
    flex: 4,
  },

});
