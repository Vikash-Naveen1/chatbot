import dayjs from 'dayjs'
import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import './ChatInput.css'


export function ChatInput( {chatMessage,setChatMessage} ){
        const [inputText,setInputText]=useState('');
        const [isLoading,setIsLoading]=useState(false)
        function saveInputText(event){
          setInputText(event.target.value)
        }


        async function sendMessage(){ //Adding async before the function is to use await function inside the function 
          if(isLoading || inputText===''){
            return;
          }
          setIsLoading(true)
          setInputText('')
          const newChatMessage=[
          ...chatMessage,
          {
          message:inputText,
          sender:"user",
          time:dayjs().valueOf(),
          id:crypto.randomUUID()
          }
          ];
          setChatMessage(newChatMessage)
          setChatMessage([
            ...newChatMessage,
            {
              message:"loading",
              sender:"robot",
              isLoading:true,
              id:crypto.randomUUID(),
            }
          ])
          let response=await Chatbot.getResponseAsync(inputText) 
          if(typeof response==="object"){
            response=response?.props?.children ?? JSON.stringify(response);
          }
//for this function "getResponseAsync"
//  chatbot thinks for a second and then responds...It returns a promise...promise is a value that is not available yet 
//but will be available in future....Adding await waits for the value to be available before continuing.
          setChatMessage(prev=>
            prev.map(msg=>
            msg.isLoading
            ?{
              message:response,
              sender:"robot",
              time:dayjs().valueOf(),
              id:msg.id
          }
          :msg
          )
        );

          setIsLoading(false)
        }

        
        function clearmsg(){
          setChatMessage([])
        }

        function enterFn(event){
          if(event.key==='Enter'){
            sendMessage()
          }
          if(event.key==='Escape'){
            setInputText('')
          }
        }


        return(
          <div className="send-msgalign">
            <input 
              placeholder="Send a message to chatbot" 
              size="30" 
              onChange={saveInputText}
              onKeyDown={enterFn}
              value={inputText}
              className="send-message"
            />
            <button 
            onClick={sendMessage}
            className="send-button"
            >Send</button>
            <button 
            onClick={clearmsg}
            className='clear-msg'
            >Clear
            </button>
          </div>
        );
      }
    
export default ChatInput