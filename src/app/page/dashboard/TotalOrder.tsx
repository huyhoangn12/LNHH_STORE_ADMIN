import { faBox, faHandHoldingDollar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Stack } from "@mui/material";
import { OrderTodayRes } from "../../interface";

import { FormatMoney } from "../../util/format-money";

type TotalOrderType = {
  orderToday: OrderTodayRes;
};

export const TotalOrder: React.FC<TotalOrderType> = ({ orderToday }) => {
  return (
    <>
      <div className="white_card card_height_100 mb_20">
        <div className="white_card_header">
          <div className="box_header m-0">
            <div className="main-title">
              <h3 className="m-0">Total order today</h3>
            </div>
          </div>
        </div>
        <Stack
          direction={"row"}
          justifyContent={"space-around"}
          padding={2}
          alignItems={"center"}
        >
          <FontAwesomeIcon
            icon={faBox}
            size="5x"
            style={{ flexGrow: 1 }}
            className="primary-color"
          />
          <h4
            className="text-2xl! font-semibold! mb-0 me-2"
            style={{ flexGrow: 3, textAlign: "center", color: "black" }}
          >
            {orderToday.count}
          </h4>
        </Stack>
      </div>
      <div className="white_card card_height_100 mb_20">
        <div className="white_card_header">
          <div className="box_header m-0">
            <div className="main-title">
              <h3 className="m-0">Total Revenue today</h3>
            </div>
          </div>
        </div>
        <Stack
          direction={"row"}
          justifyContent={"space-around"}
          padding={2}
          alignItems={"center"}
        >
          <FontAwesomeIcon
            icon={faHandHoldingDollar}
            size="5x"
            style={{ flexGrow: 1 }}
            className="primary-color"
          />

          <h4
            className="text-2xl! font-semibold! mb-0 me-2"
            style={{ flexGrow: 3, textAlign: "center", color: "black" }}
          >
            {FormatMoney(orderToday.revenue)}
          </h4>
        </Stack>
      </div>
    </>
  );
};
