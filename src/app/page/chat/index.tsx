import { ChatBox } from "./ChatBox";
import { ChatTable } from "./ChatTable";
import { Title } from "./title";

import { useSocket } from "../../context/socket.context";
import { useEffect, useState } from "react";
import { useAuthStore } from "../../store/use-auth.store";
import { useList } from "../../hook/use-list";
import { Chat } from "../../interface/chat";
import { Message } from "../../interface/message";
import { BaseResponse } from "../../interface/base-response";
import { Grid2 } from "@mui/material";
import { enqueueSnackbar } from "notistack";

export const ChatPage = () => {
  const identity = useAuthStore((s) => s.identity);
  const [currentChat, setCurrentChat] = useState<Chat | undefined>(undefined);
  const {
    lists: custList,
    findAndUpdate: findAndUpdateCust,
    find: findCust,
  } = useList<Chat>({
    resource_path: "chat",
    initials: [],
  });

  const {
    lists: messList,
    setResrcPath: setResrcPathMess,
    push: pushMess,
  } = useList<Message>({
    resource_path: "",
    initials: [],
  });

  const { socket, isConnected } = useSocket();
  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.on("CHAT", (response: BaseResponse<Message>) => {
      const mess = response.data;
      console.log(mess);

      if (!mess) return;
      if (!currentChat || currentChat._id != mess.chat_id) {
        const cust = findCust((item) => item._id == mess.chat_id);

        if (!cust) return;
        findAndUpdateCust((item) => item._id == mess.chat_id, {
          ...cust,
          has_mess: true,
        });

        return;
      }
      pushMess(mess);
    });

    return () => {
      socket.off("CHAT");
    };
  }, [socket, isConnected, currentChat]);

  useEffect(() => {
    if (!currentChat) return;
    setResrcPathMess(`message/${currentChat._id}`);
  }, [currentChat]);

  const OnUserSelected = (chat: Chat) => {
    findAndUpdateCust((item) => item._id == chat._id, {
      ...chat,
      has_mess: false,
    });
    setCurrentChat(chat);
  };

  const OnSendMess = (receiver_id: string, mess: string) => {
    if (!mess) {
      return;
    }

    if (!isConnected) {
      enqueueSnackbar("Disconnected server, reload and try again", {
        variant: "warning",
      });
      return;
    }

    socket?.emit("CHAT", {
      receiver_id,
      content: mess,
      chat_id: currentChat?._id,
    });
  };

  return (
    <>
      <Title />
      <Grid2 style={{ height: "calc(100vh - 12.5rem)" }} container>
        <Grid2
          size={3}
          className={`d-md-block`}
          style={{ zIndex: 1050, height: "100%" }}
        >
          <ChatTable chats={custList} OnSelectChat={OnUserSelected} />
        </Grid2>
        <Grid2 size={9}>
          {currentChat ? (
            <ChatBox
              messages={messList}
              currentChat={currentChat}
              currentSellerId={identity?.user_id as string}
              OnSendMess={OnSendMess}
            />
          ) : (
            <></>
          )}
        </Grid2>
      </Grid2>
    </>
  );
};
