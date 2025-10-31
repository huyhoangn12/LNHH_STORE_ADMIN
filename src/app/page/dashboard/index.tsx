import { ChangeEvent, useEffect, useState } from "react";
import { OrderTable } from "./OrderTable";
import { Title } from "./title";
import { Order, OrderApi, OrderTodayRes } from "../../interface";
import { FilterDateType, RevenueChart } from "./RevanueChart";
import { TotalOrder } from "./TotalOrder";
import { ConfirmDeliveryDialog } from "../../components/ConfirmDeliveryDialog";
import { OrderStatus } from "../../enum";
import { ConfirmCancelDialog } from "../../components/ConfirmCancelOrderDialog";
import { RevenueByDateType } from "../../types";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Pagination,
  TextField,
  Paper,
  Grid2,
} from "@mui/material";
import { useList } from "../../hook/use-list";
import { useQuery } from "../../hook/use-query";
import { useDebounce } from "../../hook/use-debounce";
import dayjs from "dayjs";

export const DashboardPage = () => {
  const [orderIdSelected, setOrderSelected] = useState<string>("");
  const [isOpenDeli, setIsOpenDeli] = useState<boolean>(false);
  const [isOpenCancel, setIsOpenCancel] = useState<boolean>(false);

  const [orderToDay, setOrderToDay] = useState<OrderTodayRes>({
    revenue: 0,
    count: 0,
  });
  const [revenueChart, setRevenueChart] = useState<RevenueByDateType[] | []>(
    []
  );

  const { queryString, updatePage, addFilter, removeFilter } = useQuery({
    filters: [{ key: "status", operator: "=", value: "all" }],
    pageQuery: { sort: "-order_date" },
  });
  const {
    lists: orderList,
    metaData: metaDataOrder,
    findAndUpdate: findAndUpdateOrder,
    find: findOrder,
  } = useList<Order>({
    resource_path: "order/seller",
    queryString,
  });

  const OnSearch = useDebounce((e: ChangeEvent<HTMLInputElement>) => {
    const order_code = e.target.value;
    if (order_code == "") {
      removeFilter("order_code");
    } else {
      addFilter("order_code", "=", order_code);
    }
  });

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const start_date = new Date();
    start_date.setDate(1);
    const start_date_str = [
      String(start_date.getMonth() + 1).padStart(2, "0"),
      String(start_date.getDate()).padStart(2, "0"),
      start_date.getFullYear(),
    ].join("/");

    let end_date = new Date();
    end_date.setMonth(end_date.getMonth() + 1);
    end_date.setDate(0);
    const end_date_str = [
      String(end_date.getMonth() + 1).padStart(2, "0"),
      String(end_date.getDate()).padStart(2, "0"),
      end_date.getFullYear(),
    ].join("/");

    const data = await Promise.all([
      OrderApi.orderToday(),
      OrderApi.RevenueByDate(start_date_str, end_date_str),
    ]);
    console.log(data);

    if (data[0]) setOrderToDay(data[0]);
    if (data[1]) setRevenueChart(data[1]);
  };

  //hiển thị confirm dialog
  const OnDeliveryOrder = (order_id: string) => {
    if (!order_id) return;
    setOrderSelected(order_id);
    setIsOpenDeli(true);
  };

  //đồng ý giao hàng
  const OnOKDeli = async () => {
    const success = await OrderApi.updateOrderStatus(
      orderIdSelected,
      OrderStatus.DELIVERY
    );
    if (success) {
      setIsOpenDeli(false);
      const order = findOrder((o) => o._id == orderIdSelected);
      if (!order) return;
      findAndUpdateOrder((o) => o._id == orderIdSelected, {
        ...order,
        status: OrderStatus.DELIVERY,
      });
    }
  };

  //hiển thị hủy order dialog
  const OnCancelOrder = (order_id: string) => {
    if (!order_id) return;
    setOrderSelected(order_id);
    setIsOpenCancel(true);
  };

  //đồng ý hủy order
  const OnOkCancel = async () => {
    const success = await OrderApi.updateOrderStatus(
      orderIdSelected,
      OrderStatus.CANCELED
    );
    if (success) {
      setIsOpenCancel(false);
      const order = findOrder((o) => o._id == orderIdSelected);
      if (!order) return;
      findAndUpdateOrder((o) => o._id == orderIdSelected, {
        ...order,
        status: OrderStatus.CANCELED,
      });
    }
  };

  const OnStatistiticFilter = async (filter_date: FilterDateType) => {
    const start_date = new Date(filter_date.from_date)
      .toISOString()
      .split("T")[0];
    const end_date = dayjs(filter_date.to_date)
      .add(1, "month")
      .toISOString()
      .split("T")[0];
    const data = await OrderApi.RevenueByDate(start_date, end_date);
    setRevenueChart(data);
  };

  return (
    <>
      <ConfirmDeliveryDialog
        isOpen={isOpenDeli}
        OnCancel={() => setIsOpenDeli(false)}
        OnOK={OnOKDeli}
      />
      <ConfirmCancelDialog
        isOpen={isOpenCancel}
        OnClose={() => setIsOpenCancel(false)}
        OnOK={OnOkCancel}
      />
      <Title />
      <Grid2 container spacing={3}>
        <Grid2 size={8}>
          <Paper elevation={3}>
            <RevenueChart
              revenueByDate={revenueChart}
              OnFilter={OnStatistiticFilter}
            />
          </Paper>
        </Grid2>
        <Grid2 size={4}>
          <Paper elevation={3}>
            <TotalOrder orderToday={orderToDay} />
          </Paper>
        </Grid2>
      </Grid2>
      <Grid2 size={12}>
        <Paper elevation={3} className="order_table p-3">
          <Stack className="flex-row! justify-between! p-3">
            <h3>Orders</h3>
            <Stack className="flex-row! gap-3">
              <TextField onChange={OnSearch} size="small" label="Order code" />
              <FormControl size="small" variant="outlined" className="w-45">
                <InputLabel>Status</InputLabel>
                <Select
                  label="Status"
                  defaultValue={"all"}
                  onChange={(e) => addFilter("status", "=", e.target.value)}
                >
                  <MenuItem value={"all"}>All</MenuItem>
                  <MenuItem value={OrderStatus.PROCESSING}>
                    <span className="text-[#F1B01A]">Processing</span>
                  </MenuItem>
                  <MenuItem value={OrderStatus.COMPLETED}>
                    <span className="text-[#085C1F]"> Completed</span>
                  </MenuItem>
                  <MenuItem value={OrderStatus.CANCELED}>
                    <span className="text-[#BB2D3B]">Canceled</span>
                  </MenuItem>
                  <MenuItem value={OrderStatus.DELIVERY}>
                    <span className="text-[#0065C9]">Delivery</span>
                  </MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </Stack>

          <OrderTable
            orders={orderList}
            OnCancel={OnCancelOrder}
            OnDelivery={OnDeliveryOrder}
          />
          <Pagination
            count={metaDataOrder?.page_size}
            variant="outlined"
            shape="rounded"
            color="primary"
            onChange={(_, page: number) => updatePage(page)}
            style={{
              marginTop: "10px",
              display: "flex",
              justifyContent: "center",
            }}
          />
        </Paper>
      </Grid2>
    </>
  );
};
