import TabBar from '../TabBar'
import ChatsList from '../Components/TabBar/ChatsList'
import '../Styles/Chats.css'
import Direct from '../Components/TabBar/Direct'

function Chats() {
  return (
    <div className="chats">
      <h1>Chats</h1>
      <Direct />
      <ChatsList />
      <TabBar />
    </div> 
  );
}

export default Chats;
  