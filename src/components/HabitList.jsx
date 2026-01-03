function HabitList(props){
    // console.log(props.habits);
    //props can be called anything like habits but then it'd be habits.habits
    //its habits.habits b/c we called it habits in App.jsx


    const listOfHabits = props.habits.map(habit => <li key={habit.id}> 
                                                    {habit.habitN}
                                                </li>);

    return(
        <>
            <p>This is the HabitList</p>
            <ul>{listOfHabits}</ul>
        </>
    )
}

export default HabitList