import { Avatar, Stack, TextField } from "@mui/material";
import { JSX } from "react/jsx-runtime";
import { host } from "../../constant";
import { useEffect, useRef, useState } from "react";
import { enqueueSnackbar } from "notistack";
import { useAuthStore } from "../../store/use-auth.store";
import { Message } from "../../interface/message";
import { Chat } from "../../interface/chat";
import clsx from "clsx";

type ChatBoxType = {
  messages: Message[];
  currentChat: Chat;
  currentSellerId: string;
  OnSendMess: (receiver_id: string, mess: string) => void;
};

export const ChatBox: React.FC<ChatBoxType> = (props) => {
  const identity = useAuthStore((s) => s.identity);
  const [mess, setMess] = useState<string>("");
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!chatContainerRef?.current) {
      return;
    }
    chatContainerRef.current.scroll({
      top: chatContainerRef.current?.scrollHeight,
      behavior: "instant",
    });
  }, [props.messages]);

  const RenderChat = (mess: Message): JSX.Element => {
    return (
      <Stack
        direction={"row"}
        gap={2}
        className={clsx(
          "mess",
          mess.sender_id != props.currentSellerId && "mess-left"
        )}
      >
        <div>
          {mess.sender_id != props.currentSellerId ? (
            <div className="message_preview_thumb">
              <Avatar
                src={`${host.BASE_RESOURCE + customer?.avatar}`}
                alt=""
                className="w-[25px]! h-[25px]!"
              />
            </div>
          ) : (
            <></>
          )}
        </div>
        <div
          className="message_content_view red_border"
          style={{
            padding: "5px 10px",
            borderRadius: "10px",
            background: "rgba(0,0,0,.1)",
          }}
        >
          <p style={{ color: "black", fontWeight: "bolder" }}>{mess.content}</p>
        </div>
      </Stack>
    );
  };

  const customer = props.currentChat.owners.find(
    (item) => item._id != identity?.user_id
  );

  return (
    <div className="messages_chat mb_30 ms-3">
      <div className="white_box " style={{ height: "calc(100vh - 16rem)" }}>
        <Stack
          direction={"row"}
          alignContent={"center"}
          style={{ borderBottom: "1px solid rgb(217, 220, 225)" }}
        >
          <div className="mr_15 mt-0 mb-2" style={{ width: "50px" }}>
            <Avatar
              className="img-fluid radius_50"
              src={`${host.BASE_RESOURCE + customer?.avatar}`}
              alt=""
            />
          </div>
          <h5 style={{ fontWeight: "bold" }}>{customer?.full_name}</h5>
        </Stack>
        <Stack
          direction={"column"}
          gap={2}
          className="chat-box"
          ref={chatContainerRef}
          style={{ marginTop: "2rem" }}
        >
          {props.messages.map((mess) => (
            <div key={mess._id}>{RenderChat(mess)}</div>
          ))}
        </Stack>
      </div>
      <div className="message_send_field">
        <Stack direction={"row"} gap={2} style={{ marginTop: "1rem" }}>
          <TextField
            size="small"
            fullWidth
            placeholder="Write your message"
            value={mess}
            onChange={(e) => setMess(e.target.value)}
            onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
              if (event.key === "Enter" && !event.shiftKey) {
                if (!props.currentChat) {
                  enqueueSnackbar("Select one user!", { variant: "warning" });
                  return;
                }
                props.OnSendMess(customer?._id as string, mess);
                setMess("");
              }
            }}
          />
          <button
            className="btn_1"
            style={{ height: "40px" }}
            type="button"
            onClick={() => {
              if (!props.currentChat) {
                enqueueSnackbar("Select one user!", { variant: "warning" });
                return;
              }
              props.OnSendMess(customer?._id as string, mess);
              setMess("");
            }}
          >
            Send
          </button>
        </Stack>
      </div>
    </div>
  );
};
