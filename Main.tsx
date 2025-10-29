import { useEffect, useState } from "react";
import ChatRoom from "./ChatRoom";

export interface Message {
  name: string; //대충 메세지 내용 예시
  msg: string;
}

interface ResponseType {
  msgList: Message[]; //대충 백엔드 응답 예시
  status: "open" | "close" | "pending"; // 상담시간이 아닐때, 정상시간일때, 뭐 그런거 응답받는걸로 저장하심댈듯
}

const Main = () => {
  const token = "token"; // << 백엔드 연결할때 토큰쓸텐데 그거임

  const [messages, setMessages] = useState<Message[]>([]); // << 전역으로 잘 바꿔보세요

  useEffect(() => {
    if (!token) return;
    const ws = setWebSocket(token);
    return () => {
      ws.close();
    };
  }, []);

  // 웹소켓 호출이 useEffect 밖에 있어야함
  // setWebSocket은 WebSocket 객체를 반환하는데, Effect함수에 return문 보면 close()메서드를 호출해서 소켓 연결을 닫는 걸 알 수 있음
  // 따라서 현재 컴포넌트가 언마운트되면 별 이슈없이 소켓이 종료됨

  const setWebSocket = (token: string) => {
    const ws = new WebSocket("wss://backend.com");
    ws.onopen = () => {
      const payload = JSON.stringify({
        // <<- 일반적으로 소켓통신은 직렬화된 문자열로 주고받기때문에 JSON으로 parsing하거나 stringlyfy해야함
        header: {
          Authorization: `Bearer ${token}` // <<- 여기는 백엔드가 하라는대로 하면 됨
        },
        body: {} // <<- 여기도 백엔드 가이드따라
      });
      ws.send(payload);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const wssData = data?.body?.list as ResponseType; // 응답 콘솔찍으면서 타입맞추셈
      if (!wssData) return;

      if ("기존의 메세지로 초기화하는 경우") {
        setMessages(wssData.msgList);
      }

      if ("새로운 메세지가 온 경우") {
        setMessages((prev) => {
          // 전역State건, 그냥 state건 배열을 관리할 땐 기존 배열을 복사해서 대체하는 게 나은 것 같아요
          // concat같이 직접적인 배열 편집을 state에 하는 것보다 setter함수를 써서 대체하는 게 나아요

          const newList = [...prev];
          newList.push("new Message");
          return newList;
        });
      }
    };
    return ws;
  };

  return (
    <div>
      <ChatRoom messages={messages} />
    </div>
  );
};

export default Main;
