import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import { Line } from "react-chartjs-2";
import React, { useState, useEffect } from "react";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Chart, registerables } from "chart.js";
import {
  Button,
  FormControl,
  InputLabel,
  OutlinedInput,
  Stack,
} from "@mui/material";
import { RevenueByDateType } from "../../types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
Chart.register(...registerables);

type RevenueChartType = {
  revenueByDate: RevenueByDateType[] | [];
  OnFilter: (filter_date: FilterDateType) => void;
};

export type FilterDateType = {
  from_date: string;
  to_date: string;
};

export const RevenueChart: React.FC<RevenueChartType> = (props) => {
  const [filter_date, setFilterDate] = useState<FilterDateType>(() => {
    const date = new Date();
    const month = date.getMonth() + 1;
    const from_date = [
      date.getFullYear(),
      String(month).padStart(2, "0"),
      "01",
    ].join("-");

    const to_date = [
      date.getFullYear(),
      String(month).padStart(2, "0"),
      month === 2 ? "28" : "30",
    ].join("-");

    return {
      from_date,
      to_date,
    };
  });
  const [chartData, setChartData] = useState({
    labels: [] as string[],
    datasets: [] as any[],
  });
  const fetchRevenueData = async () => {
    const labels = [] as any;
    const data = [] as any;
    labels.push("");
    data.push(0);
    props.revenueByDate?.map((item) => {
      labels.push(item.date);
      data.push(item.revenue);
    });
    setChartData({
      labels,
      datasets: [
        {
          label: "Revenue by date (đ)",
          data,
          borderColor: "rgba(75,192,192,1)",
          fill: false,
        },
      ],
    });
  };

  useEffect(() => {
    fetchRevenueData();
  }, [props.revenueByDate]);
  const options = {
    responsive: true, // Để biểu đồ tự điều chỉnh kích thước
    maintainAspectRatio: false, // Không giữ tỷ lệ cố định
    scales: {
      x: {
        ticks: {
          display: false, // Ẩn toàn bộ nhãn trục X
        },
      },
    },
  };
  return (
    <div className="white_card mb_20">
      <div className="white_card_header">
        <div className=" m-0">
          <div className="main-title">
            <Stack
              direction={"row"}
              spacing={2}
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3 className="m-0">Revenue</h3>
              <Stack direction={{ sm: "column", md: "row" }} gap={3}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <FormControl variant="outlined" size="small">
                    <InputLabel htmlFor="input_from_date">From date</InputLabel>
                    <OutlinedInput
                      id="input_from_date"
                      type={"date"}
                      label="From date"
                      value={filter_date.from_date}
                      onChange={(e) =>
                        setFilterDate({
                          ...filter_date,
                          from_date: e.target.value,
                        })
                      }
                    />
                  </FormControl>
                  <FormControl variant="outlined" size="small">
                    <InputLabel htmlFor="input_from_date">From date</InputLabel>
                    <OutlinedInput
                      id="input_from_date"
                      type={"date"}
                      label="From date"
                      value={filter_date.to_date}
                      onChange={(e) =>
                        setFilterDate({
                          ...filter_date,
                          to_date: e.target.value,
                        })
                      }
                    />
                  </FormControl>
                </LocalizationProvider>
                <Button
                  variant="outlined"
                  size="small"
                  color="success"
                  onClick={() => props.OnFilter(filter_date)}
                >
                  <FontAwesomeIcon icon={faFilter} size={"lg"} />
                </Button>
              </Stack>
            </Stack>
          </div>
          <div className="float-lg-right float-none sales_renew_btns justify-content-end"></div>
        </div>
      </div>
      <div className="white_card_body" style={{ height: "260px" }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};
