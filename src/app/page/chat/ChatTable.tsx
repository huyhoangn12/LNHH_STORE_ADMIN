import { Avatar, Stack } from "@mui/material";
import { host } from "../../constant";
import { Chat } from "../../interface/chat";
import { User } from "../../interface/user";
import { useAuthStore } from "../../store/use-auth.store";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleDot } from "@fortawesome/free-solid-svg-icons";

type ChatTableType = {
  chats: Chat[];
  OnSelectChat: (user: Chat) => void;
};
export const ChatTable: React.FC<ChatTableType> = ({ chats, OnSelectChat }) => {
  const identity = useAuthStore((s) => s.identity);
  return (
    <>
      <div className="white_box ">
        <div className="white_box_tittle list_header">
          <h4 style={{ fontWeight: "bold" }}>Customers</h4>
        </div>

        <ul className="chat-box" style={{ height: "calc(100vh - 16rem)" }}>
          {chats?.map((chat) => {
            const customer = chat.owners.find(
              (item) => item._id != identity?.user_id
            ) as User;
            return (
              <Stack
                key={chat._id}
                onClick={() => OnSelectChat(chat)}
                className="hover:bg-gray-300 p-3 rounded cursor-pointer flex-row! gap-3 items-center border-b-1 border-gray-300"
              >
                <FontAwesomeIcon
                  icon={faCircleDot}
                  color={chat.has_mess ? "#FD0031" : "transparent"}
                />
                <div className="message_preview_thumb">
                  <Avatar
                    src={`${host.BASE_RESOURCE + customer.avatar}`}
                    alt=""
                  />
                </div>
                <div>
                  <h6 className="text-dark">{customer.full_name}</h6>
                </div>
              </Stack>
            );
          })}
        </ul>
      </div>
    </>
  );
};
