import { useRef,useEffect } from 'react'
import dayjs from 'dayjs'
import RobotPicture from '../assets/chatbot.png'
import UserPicture from '../assets/profile.png'
import Loader from '../assets/loading-spinner.gif'
import UserProfileImage from '../assets/profile-1.jpg'
import './ChatMessages.css'

export function ChatMessage(props){ //function ChatMessage({message,sender})  It also works as the same thing
        const {message , sender , time , isLoading}=props;
        return (
          <div className={sender==='user' ? 
          'chat-input-user' : 'chat-input-robot'}>
            {sender==='robot' && 
            (<img src={RobotPicture} width="50" />)}
            <div className="text-message">
            {isLoading ? (
              <img src={Loader} className="gif-style"/>
            ): (
              typeof message==="string" || typeof message==="number"
              ? message : ""
            )}
            {time && (
              <div className="chat-msg-time">{dayjs(time).format('h:mma')}</div>
            )}
            </div>
            {sender==='user' && 
            (<img src={UserPicture} width="50" />)}
            {/* <img src={UserProfileImage} className="my-image"/> */}
          </div>
        );
      }
      function useAutoScroll(dependencies){
        const containerRef=useRef(null);
        useEffect(()=>{
          const containerElem=containerRef.current;
          if(containerElem){
            containerElem.scrollTop=containerElem.scrollHeight;
          }
        },dependencies)
        return containerRef;
      }
      
      function ChatMessages({chatMessage}){
        const chatMessageRef=useAutoScroll([chatMessage])
        return(
        <div className="chat-message-container" ref={chatMessageRef}>
        {/*<button onClick={SendMessage}>Send Message</button> /*onClick->Event  SendMessage-Event Handler*/}
        {chatMessage.map((chatmsg)=>{
          return(
            <ChatMessage 
              message={chatmsg.message}
              sender={chatmsg.sender}
              key={chatmsg.id}
              time={chatmsg.time}
              isLoading={chatmsg.isLoading}
            />
            );
          })}
          </div>
        );
      }

export default ChatMessages