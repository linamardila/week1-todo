import React, { useState } from 'react';
const styles = {                                               
      container: {                                                 
        maxWidth: '500px',                                         
        margin: '40px auto',                                       
        padding: '20px',                                           
        fontFamily: 'Arial, sans-serif',                           
      },                                                           
     title: {                                                     
       textAlign: 'center',                                       
       color: '#333',                                             
       marginBottom: '20px',                                      
     },                                                           
     inputContainer: {                                            
       display: 'flex',                                           
       gap: '10px',                                               
       marginBottom: '20px',                                      
     },                                                           
     input: {                                                     
       flex: 1,                                                   
       padding: '12px 16px',                                      
       fontSize: '16px',                                          
       border: '2px solid #ddd',                                  
       borderRadius: '8px',                                       
       outline: 'none',                                           
     },                                                           
     addButton: {                                                 
       padding: '12px 24px',                                      
       fontSize: '16px',                                          
       backgroundColor: '#4CAF50',                                
       color: 'white',                                            
       border: 'none',                                            
       borderRadius: '8px',                                       
       cursor: 'pointer',                                         
     },                                                           
     list: {                                                      
       listStyle: 'none',                                         
       padding: 0,                                                
       margin: 0,                                                 
     },                                                           
     todoItem: {                                                  
       display: 'flex',                                           
       justifyContent: 'space-between',                           
       alignItems: 'center',                                      
       padding: '16px',                                           
       marginBottom: '12px',                                      
       backgroundColor: '#f9f9f9',                                
       border: '1px solid #e0e0e0',                               
       borderRadius: '8px',                                       
       boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',                 
     },                                                           
     todoText: {                                                  
       fontSize: '16px',                                          
       color: '#333',                                             
     },                                                           
     deleteButton: {                                              
      padding: '8px 16px',                                       
      fontSize: '14px',                                          
       backgroundColor: '#e74c3c',                                
       color: 'white',                                            
       border: 'none',                                            
       borderRadius: '6px',                                       
       cursor: 'pointer',                                         
     },                                                           
    };                                                             
       
function TodoList() {
  const [todos, setTodos] = useState([
    'Water the plants',
    'Go to the gym'
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, inputValue.trim()]);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleAddTodo();
  };
  
  const handleDeleteTodo = (index) => { 
    setTodos(todos.filter((_, i) => i !== index));
};

  return (
    <div style={styles.container}>                            
          <h2 style={styles.title}>Todo List</h2>                 
          <div style={styles.inputContainer}> 
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter a new todo"
        />
         <button onClick={handleAddTodo} style={styles.addButton}>Add</button>  
      </div>
      <ul style={styles.list}>
        {todos.map((todo, index) => (
           <li key={index} style={styles.todoItem}>            
                       <span style={styles.todoText}>{todo}</span>       
                       <button onClick={() => handleDeleteTodo(index)} style={styles.deleteButton}>Delete</button>  
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;

