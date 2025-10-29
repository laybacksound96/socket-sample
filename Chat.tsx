import { Message } from "./Main";
import React from "react";

const Chat = ({ message: { name, msg } }: { message: Message }) => {
  return (
    <div>
      <p>{msg}</p>
      <p>상담사 {name}</p>
    </div>
  );
};

export default React.memo(Chat); // <<- 이건 일종의 렌더링 캐싱기법인데, props 변화가 없으면 렌더링 계산을 건너뛰고 이전의 props로 계산한 결과를 보여줘요
// 채팅방같은데서 메세지량이 많이 이동할텐데, 이런데서 깨알같이 캐싱하면 성능이 좀 ㄱㅊ아짐
