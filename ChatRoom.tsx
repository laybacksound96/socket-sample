import Chat from "./Chat";
import { Message } from "./Main";

const ChatRoom = ({ messages }: { messages: Message[] }) => {
  return (
    <div>
      {messages.map((message) => {
        return <Chat message={message} />;
      })}
    </div>
  );
};

export default ChatRoom;
