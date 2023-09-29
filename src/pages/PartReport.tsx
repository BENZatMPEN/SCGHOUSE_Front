import React, { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import type { InputRef } from "antd";
import { Button, DatePicker, Input, Space, Table } from "antd";
import type { ColumnsType, ColumnType } from "antd/es/table";
import dayjs from "dayjs";
import { SearchOutlined } from "@ant-design/icons";
import Highlighter from "react-highlight-words";
import { FilterConfirmProps } from "antd/es/table/interface";
import * as XLSX from "xlsx";
import LayoutComp from "../component/Layout";

interface DataType {
    key: React.Key;
    record_date_time: string;
    house_name: string;
    house_code: string;
    part_order: string;
    type: string;
    total_unit: string;
    mj_date: string;
    mj_date_time: string;
    installation_date: string;
    part_finish_date_time: string;
    weight: string;
    ct_mj: string;
    ct_buffer: string;
    ct_bypass1: string;
    ct_ew: string;
    ct_ee_in: string;
    ct_iwpt: string;
    ct_bypass2: string;
    ct_door: string;
    ct_windows: string;
    ct_scaffold: string;
    ct_loading: string;
    ct_weight: string;
}

type DataIndex = keyof DataType;

interface Config {
    headers: {
        Authorization: string;
    };
    params?: {
        startDate?: string | null;
        endDate?: string | null;
    };
}
const PartReport: React.FC = () => {
    const dateFormat = "YYYY/MM/DD";
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [searchedColumn, setSearchedColumn] = useState("");
    const searchInput = useRef<InputRef>(null);
    const [startDate, setStartDate] = useState<dayjs.Dayjs | null>(null); // ระบุ Dayjs ใน useState
    const [endDate, setEndDate] = useState<dayjs.Dayjs | null>(null); // ระบุ Dayjs ใน useState
    const [disableSearch, setDisableSearch] = useState(true);
    const [disableExport, setDisableExport] = useState(true);

    const handleSearch = (
        selectedKeys: string[],
        confirm: (param?: FilterConfirmProps) => void,
        dataIndex: DataIndex
    ) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex);
    };

    const handleReset = (clearFilters: () => void) => {
        clearFilters();
        setSearchText("");
    };

    const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<DataType> => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
            <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
                    style={{ marginBottom: 8, display: "block" }}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
                        icon={<SearchOutlined />}
                        size="small"
                        style={{ width: 90 }}
                    >
                        Search
                    </Button>
                    <Button
                        onClick={() => clearFilters && handleReset(clearFilters)}
                        size="small"
                        style={{ width: 90 }}
                    >
                        Reset
                    </Button>
                    <Button
                        type="link"
                        size="small"
                        onClick={() => {
                            confirm({ closeDropdown: false });
                            setSearchText((selectedKeys as string[])[0]);
                            setSearchedColumn(dataIndex);
                        }}
                    >
                        Filter
                    </Button>
                    <Button
                        type="link"
                        size="small"
                        onClick={() => {
                            close();
                        }}
                    >
                        close
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? "#1677ff" : undefined }} />,
        onFilter: (value, record) =>
            record[dataIndex]
                .toString()
                .toLowerCase()
                .includes((value as string).toLowerCase()),
        onFilterDropdownOpenChange: (visible) => {
            if (visible) {
                setTimeout(() => searchInput.current?.select(), 100);
            }
        },
        render: (text) =>
            searchedColumn === dataIndex ? (
                <Highlighter
                    highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
                    searchWords={[searchText]}
                    autoEscape
                    textToHighlight={text ? text.toString() : ""}
                />
            ) : (
                text
            ),
    });

    const columns: ColumnsType<DataType> = [
        {
            title: "Record Date/Time",
            width: 180,
            dataIndex: "record_date_time",
            key: "record_date_time",
            fixed: "left",
            ...getColumnSearchProps("record_date_time"),
        },
        {
            title: "House Name",
            width: 150,
            dataIndex: "house_name",
            key: "house_name",
            fixed: "left",
            ...getColumnSearchProps("house_name"),
        },
        {
            title: "House Code",
            dataIndex: "house_code",
            key: "house_code",
            width: 150,
            ...getColumnSearchProps("house_code"),
        },
        {
            title: "Part Order",
            dataIndex: "part_order",
            key: "part_order",
            width: 120,
            // ...getColumnSearchProps('part_order'),
        },
        {
            title: "Type",
            dataIndex: "type",
            key: "type",
            width: 100,
        },
        {
            title: "Total Unit",
            dataIndex: "total_unit",
            key: "total_unit",
            width: 120,
        },
        {
            title: "MJ Date",
            dataIndex: "mj_date",
            key: "mj_date",
            width: 100,
        },
        {
            title: "MJ Date/Time",
            dataIndex: "mj_date_time",
            key: "mj_date_time",
            width: 150,
        },
        {
            title: "Installation Date",
            dataIndex: "installation_date",
            key: "installation_date",
            width: 150,
        },
        {
            title: "Part Finish Date/Time",
            dataIndex: "part_finish_date_time",
            key: "part_finish_date_time",
            width: 200,
        },
        {
            title: "weight (kg)",
            dataIndex: "weight",
            key: "weight",
            width: 150,
        },
        {
            title: "CT(Min) @MJ",
            dataIndex: "ct_mj",
            key: "ct_mj",
            width: 150,
        },
        {
            title: "CT(Min) @MJ",
            dataIndex: "ct_mj",
            key: "ct_mj",
            width: 150,
        },
        {
            title: "CT(Min) @Buffer",
            dataIndex: "ct_buffer",
            key: "ct_buffer",
            width: 150,
        },
        {
            title: "CT(Min) @BYPASS1",
            dataIndex: "ct_bypass1",
            key: "ct_bypass1",
            width: 150,
        },
        {
            title: "CT(Min) @EW",
            dataIndex: "ct_ew",
            key: "ct_ew",
            width: 150,
        },
        {
            title: "CT(Min) @EE in",
            dataIndex: "ct_ee_in",
            key: "ct_ee_in",
            width: 150,
        },
        {
            title: "CT(Min) @IWPT",
            dataIndex: "ct_iwpt",
            key: "ct_iwpt",
            width: 150,
        },
        {
            title: "CT(Min) @BYPASS2",
            dataIndex: "ct_bypass2",
            key: "ct_bypass2",
            width: 150,
        },
        {
            title: "CT(Min) @Door",
            dataIndex: "ct_door",
            key: "ct_door",
            width: 150,
        },
        {
            title: "CT(Min) @Window",
            dataIndex: "ct_windows",
            key: "ct_windows",
            width: 150,
        },
        {
            title: "CT(Min) @Scaffold",
            dataIndex: "ct_scaffold",
            key: "ct_scaffold",
            width: 150,
        },
        {
            title: "CT(Min) @Loading",
            dataIndex: "ct_loading",
            key: "ct_loading",
            width: 150,
        },
        {
            title: "CT(Min) @weight",
            dataIndex: "ct_weight",
            key: "ct_weight",
            width: 150,
        },
    ];

    const fetchDataFromAPI = useCallback(async () => {
        const token = localStorage.getItem("access_token");
        const config: Config = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        };

        config.params = {
            startDate: startDate?.format(dateFormat),
            endDate: endDate?.format(dateFormat),
        };

        axios
            .get(`${process.env.REACT_APP_BACKEND_API_ENDPOINT}/api/report/part`, config)
            .then((response) => {
                setData(response.data.data);

                if (response.data?.data?.length > 0) {
                    setDisableExport(false);
                }
            })
            .catch((error) => console.error("Error fetching data:", error));
    }, [startDate, endDate]);

    const exportExcel = () => exportToExcel(data);

    const exportToExcel = (data: any[]) => {
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
        XLSX.writeFile(wb, "data.xlsx");
    };

    const handleStartDateChange = (date: dayjs.Dayjs | null) => {
        setStartDate(date);
        if (date !== null && endDate !== null) {
            setDisableSearch(false);
        } else {
            setDisableSearch(true);
        }
    };

    const handleEndDateChange = (date: dayjs.Dayjs | null) => {
        setEndDate(date);
        if (startDate !== null && date !== null) {
            setDisableSearch(false);
        } else {
            setDisableSearch(true);
        }
    };

    const disabledEndDate = (current: dayjs.Dayjs | null) => {
        if (startDate !== null) {
            return current !== null && current.isBefore(startDate);
        }
        return false;
    };

    useEffect(() => {
        const token = localStorage.getItem("access_token");
       
        if (token) {
            fetchDataFromAPI();
        } else {
            navigate("/login");
        }
    }, [navigate, fetchDataFromAPI]);

    return (
        <LayoutComp>
            <div className="h-screen">
                <h2 className="text-lg font">Part Report</h2>
                <div className="my-5">
                    <div className="my-5 flex gap-2 items-end">
                        <div>
                            <p className="text-xs">start date</p>
                            <DatePicker
                                showTime={{ format: "HH:mm" }}
                                format="YYYY-MM-DD HH:mm"
                                onChange={handleStartDateChange}
                                onOk={handleStartDateChange}
                                value={startDate}
                            />
                        </div>
                        <div>
                            <p className="text-xs">end date</p>
                            <DatePicker
                                showTime={{ format: "HH:mm" }}
                                format="YYYY-MM-DD HH:mm"
                                onChange={handleEndDateChange}
                                onOk={handleEndDateChange}
                                disabledDate={disabledEndDate}
                                value={endDate}
                            />
                        </div>
                        <div>
                            <Button disabled={disableSearch} onClick={fetchDataFromAPI}>
                                Search
                            </Button>
                        </div>
                        <div>
                            <Button disabled={disableExport} onClick={exportExcel}>
                                Exports
                            </Button>
                        </div>
                    </div>
                </div>
                <Table className="global-table" columns={columns} dataSource={data} scroll={{ x: 1500, y: 400 }} />
            </div>
        </LayoutComp>
    );
};

export default PartReport;
