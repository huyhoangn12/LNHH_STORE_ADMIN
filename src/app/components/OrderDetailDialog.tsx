import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import { OrderDetail } from "../interface";
import { host } from "../constant";
import { FormatMoney } from "../util/format-money";

type OrderDetailDialogType = {
  orderDetails: OrderDetail[] | [];
  isOpen: boolean;
  OnClose: () => void;
};
export const OrderDetailDialog: React.FC<OrderDetailDialogType> = (props) => {
  return (
    <>
      <Dialog
        fullWidth={true}
        open={props.isOpen}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Order detail</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <div
              className="table-responsive m-b-30 p-2"
              style={{ textAlign: "center" }}
            >
              <table className="table table-striped alg-content-center">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Product</th>
                    <th scope="col">Name</th>
                    <th scope="col">Unit price</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Total price</th>
                  </tr>
                </thead>

                <tbody>
                  {props.orderDetails.length > 0 ? (
                    props.orderDetails.map((order, index) => (
                      <tr key={order._id}>
                        <td>{index + 1}</td>
                        <td>
                          <img
                            style={{
                              width: "3rem",
                              height: "3rem",
                              marginRight: "1rem",
                            }}
                            src={`${host.BASE_RESOURCE}/${order?.product?.image}`}
                            alt="avt"
                          />
                        </td>
                        <td>{order?.product?.name}</td>
                        <td>{FormatMoney(order?.price_sell)}</td>
                        <td>{order?.quantity}</td>
                        <td>
                          {FormatMoney(order?.quantity * order?.price_sell)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <></>
                  )}
                </tbody>
              </table>
            </div>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={props.OnClose} variant={"contained"}>
            close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
