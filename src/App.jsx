import { useState,useEffect } from 'react'
import { Chatbot } from 'supersimpledev'
import ChatInput from './components/ChatInput'
import dayjs from 'dayjs'
import ChatMessages from './components/ChatMessages'
import './App.css'

function App(){
  const [chatMessage,setChatMessage]=useState(JSON.parse(localStorage.getItem('messages')) || []);

  useEffect(()=>{
    localStorage.setItem('messages',JSON.stringify(chatMessage))
  },[chatMessage])


  useEffect(()=>{
    Chatbot.addResponses({
      'goodbye':'GoodBye. Have a great day.',
      'give me a unique id':function(){
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      },
      'What is the time now':`Current time is: ${dayjs().format('h:mma')}`
    });
  },[]);
  return(
    <div className="width-setter">
      {chatMessage.length===0 && (
        <p className="welcome-msg">Welcome to the chatbot project! Send a message using the text box below</p>
      )}
      <ChatMessages 
        chatMessage={chatMessage}
      />
      <ChatInput 
        chatMessage={chatMessage}
        setChatMessage={setChatMessage}
      />   
      </div>
      );
  }

export default App
