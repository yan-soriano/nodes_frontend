import '../../Styles/Chats.css'
import profile from '../../Images/profile-image.jpg'

function ChatsList() {
    return (
        <div className="chatsList">
            <button className='chatsCard'>
                <img src={profile} className='chats-profile'/>
                <h2 className='chats-name'>NickName</h2>
            </button>
        </div>
    );
}

export default ChatsList;