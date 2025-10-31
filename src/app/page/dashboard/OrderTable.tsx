import {
  faBan,
  faCircleInfo,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Avatar, Stack } from "@mui/material";
import { Order, OrderApi, OrderDetail } from "../../interface";
import { FormatDate } from "../../util";
import { host } from "../../constant";
import { OrderStatus } from "../../enum";
import { useState } from "react";
import { OrderDetailDialog } from "../../components";
import { FormatMoney } from "../../util/format-money";
import { PaymentType } from "../../enum/payment-type";
type OrderTableType = {
  orders: Order[] | [];
  OnDelivery: (order_id: string) => void;
  OnCancel: (order_id: string) => void;
};
export const OrderTable: React.FC<OrderTableType> = (props) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [oderDetails, setOrderDetails] = useState<OrderDetail[] | []>([]);
  const getColorOrder = (status: number): string => {
    if (status == OrderStatus.DELIVERY) {
      return "#0065C9";
    } else if (status == OrderStatus.CANCELED) {
      return "#BB2D3B";
    } else if (status == OrderStatus.PROCESSING) {
      return "#F1B01A";
    } else if (status == OrderStatus.COMPLETED) {
      return "#085C1F";
    }
    return "";
  };

  const viewOrderDetail = async (order_id: string) => {
    const data = await OrderApi.OrderDetail(order_id);
    setOrderDetails(data);
    setIsOpen(true);
  };

  return (
    <>
      <OrderDetailDialog
        orderDetails={oderDetails}
        isOpen={isOpen}
        OnClose={() => setIsOpen(false)}
      />

      <div
        className="table-responsive m-b-30 p-2 min-h-[55rem]"
        style={{ textAlign: "center" }}
      >
        <table className="table alg-content-center">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Code</th>
              <th scope="col">Customer</th>
              <th scope="col">Address</th>
              <th scope="col">Order date</th>
              <th scope="col">Total price</th>
              <th scope="col">Payment type</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>
          </thead>

          <tbody>
            {props.orders.length > 0 ? (
              props.orders.map((order, index) => (
                <tr key={order._id} className="group">
                  <td className="group-hover:bg-gray-100!">{index + 1}</td>
                  <td className="group-hover:bg-gray-100!">
                    {order.order_code}
                  </td>
                  <td className="group-hover:bg-gray-100!">
                    <Stack direction={"row"} gap={2} justifyContent={"center"}>
                      <Avatar
                        style={{
                          width: "3rem",
                          height: "3rem",
                        }}
                        src={host.BASE_RESOURCE + order?.customer?.avatar}
                        alt="avt"
                      />
                      <Stack gap={1}>
                        <div>{order?.customer?.full_name}</div>
                        <div>{order?.customer?.phone}</div>
                      </Stack>
                    </Stack>
                  </td>
                  <td className="group-hover:bg-gray-100!">
                    {order?.customer?.address}
                  </td>
                  <td className="group-hover:bg-gray-100!">
                    {FormatDate(order?.createdAt, "-")}
                  </td>
                  <td className="group-hover:bg-gray-100!">
                    {FormatMoney(
                      order?.items.reduce(
                        (sum, item) => (sum += item.price_sell * item.quantity),
                        0
                      ) as number
                    )}
                  </td>
                  <td className="group-hover:bg-gray-100!">
                    {order.payment_type == PaymentType.COD
                      ? "COD"
                      : "Online banking"}
                  </td>
                  <td className="group-hover:bg-gray-100!">
                    <p
                      style={{
                        color: getColorOrder(order?.status as number),
                        fontWeight: "bold",
                      }}
                      className=""
                    >
                      {OrderStatus[order?.status || 0]}
                    </p>
                  </td>
                  <td className="group-hover:bg-gray-100!">
                    <div className="btn-group" role="group">
                      {order?.status == OrderStatus.DELIVERY ||
                      order?.status == OrderStatus.COMPLETED ? (
                        <></>
                      ) : (
                        <button
                          type="button"
                          className="btn "
                          onClick={() => props.OnDelivery(order._id as string)}
                        >
                          <FontAwesomeIcon
                            icon={faTruck}
                            style={{ padding: "0 .3rem" }}
                          />
                        </button>
                      )}
                      <button
                        onClick={() => viewOrderDetail(order._id as string)}
                      >
                        <FontAwesomeIcon
                          icon={faCircleInfo}
                          size="lg"
                          style={{ padding: "0 .3rem" }}
                        />
                      </button>
                      {order.status != OrderStatus.COMPLETED && (
                        <button
                          type="button"
                          className="btn "
                          onClick={() => props.OnCancel(order._id as string)}
                        >
                          <FontAwesomeIcon
                            icon={faBan}
                            style={{ padding: "0 .3rem" }}
                          />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <></>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};
