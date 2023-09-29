import {SearchOutlined} from '@ant-design/icons';
import {useNavigate} from "react-router-dom";
import React, {useEffect, useRef, useState} from 'react';
import Highlighter from 'react-highlight-words';
import type {InputRef} from 'antd';
import {Button, DatePicker, Input, Space, Table} from 'antd';
import type {ColumnsType, ColumnType} from 'antd/es/table';
import type {FilterConfirmProps} from 'antd/es/table/interface';
import axios from 'axios';
import 'react-moment';
import dayjs from 'dayjs';
import {fetchToken} from './api/api';
import * as XLSX from 'xlsx';

interface DataType {
    key: string;
    recordDateTime: string;
    houseName: string;
    houseCode: string;
    totalUnit: string;
    mjDate: string;
    mjDateTime: string;
    installationDate: string;
    allPartFinish: string;
    duration: string;
}

interface Config {
    headers: {
        Authorization: string;
    };
    params?: {
        startDate?: string | null;
        endDate?: string | null;
    };
}

type DataIndex = keyof DataType;


const HouseReport: React.FC = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const searchInput = useRef<InputRef>(null);
    const [startDate, setStartDate] = useState<dayjs.Dayjs | null>(null); // ระบุ Dayjs ใน useState
    const [endDate, setEndDate] = useState<dayjs.Dayjs | null>(null); // ระบุ Dayjs ใน useState
    const [disableSearch, setDisableSearch] = useState(true)
    const [disableExport, setDisableExport] = useState(true)

    const handleSearch = (
        selectedKeys: string[],
        confirm: (param?: FilterConfirmProps) => void,
        dataIndex: DataIndex,
    ) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex);
    };

    const handleReset = (clearFilters: () => void) => {
        clearFilters();
        setSearchText('');
    };

    const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<DataType> => ({
        filterDropdown: ({setSelectedKeys, selectedKeys, confirm, clearFilters, close}) => (
            <div style={{padding: 8}} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
                    style={{marginBottom: 8, display: 'block'}}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
                        icon={<SearchOutlined/>}
                        size="small"
                        style={{width: 90}}
                    >
                        Search
                    </Button>
                    <Button
                        onClick={() => clearFilters && handleReset(clearFilters)}
                        size="small"
                        style={{width: 90}}
                    >
                        Reset
                    </Button>
                    <Button
                        type="link"
                        size="small"
                        onClick={() => {
                            confirm({closeDropdown: false});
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
        filterIcon: (filtered: boolean) => (
            <SearchOutlined style={{color: filtered ? '#1677ff' : undefined}}/>
        ),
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
                    highlightStyle={{backgroundColor: '#ffc069', padding: 0}}
                    searchWords={[searchText]}
                    autoEscape
                    textToHighlight={text ? text.toString() : ''}
                />
            ) : (
                text
            ),
    });

    const columns: ColumnsType<DataType> = [
        {
            title: 'Record Date/Time',
            dataIndex: 'recordDateTime',
            key: 'recordDateTime',
            width: 200,
            ...getColumnSearchProps('recordDateTime'),
        },
        {
            title: 'House Name',
            dataIndex: 'houseName',
            key: 'houseName',
            // width: '30%',
            ...getColumnSearchProps('houseName'),
        },
        {
            title: 'House Code',
            dataIndex: 'houseCode',
            key: 'houseCode',
            // width: '30%',
            ...getColumnSearchProps('houseCode'),
        },
        {
            title: 'Total Unit',
            dataIndex: 'totalUnit',
            key: 'totalUnit',
            // width: '30%',
            ...getColumnSearchProps('totalUnit'),
        },
        {
            title: 'MJ Date',
            dataIndex: 'mjDate',
            key: 'mjDate',
            // width: '30%',
            ...getColumnSearchProps('mjDate'),
        },
        {
            title: 'MJ Date/Time',
            dataIndex: 'mjDateTime',
            key: 'mjDateTime',
            // width: '30%',
            ...getColumnSearchProps('mjDateTime'),
        },
        {
            title: 'Installation Date',
            dataIndex: 'installationDate',
            key: 'installationDate',
            // width: '30%',
            ...getColumnSearchProps('installationDate'),
        },
        {
            title: 'All Part Finish Date/Time',
            dataIndex: 'allPartFinish',
            key: 'allPartFinish',
            width: 200,
            ...getColumnSearchProps('allPartFinish'),
        },
        {
            title: 'Duration',
            dataIndex: 'duration',
            key: 'duration',
            // width: '30%',
            ...getColumnSearchProps('duration'),
        },
    ];

    const dateFormat = 'YYYY/MM/DDTHH:mm:ss';

    function fetchDataFromAPI() {
        const token = localStorage.getItem('access_token');
        const config: Config = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        };

        config.params = {
            startDate: startDate?.format(dateFormat),
            endDate: endDate?.format(dateFormat),
        }
        return axios.get(`${process.env.REACT_APP_BACKEND_API_ENDPOINT}/api/report/house`, config)
            .then(response => {
                console.log(response.data.data)
                setData(response.data.data);
                if (response.data?.data?.length > 0){
                    setDisableExport(false)
                }
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                return [];
            });
    }

    function exportExcel() {
        exportToExcel(data);
    }

    function exportToExcel(data: any[]) {
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
        XLSX.writeFile(wb, 'data' + '.xlsx');
    }

    const checkToken = async () => {
        const res = fetchToken();
        if (!await res) {
            navigate('/login');
        }
    }

    useEffect(() => {
        checkToken();

        async function fetchData() {
            await fetchDataFromAPI();
        }

        fetchData();
    }, []);

    const handleStartDateChange = (date: dayjs.Dayjs | null) => {
        setStartDate(date);
        if (date !== null && endDate !== null) {
            setDisableSearch(false)
        } else {
            setDisableSearch(true)
        }
    };

    const handleEndDateChange = (date: dayjs.Dayjs | null) => {
        setEndDate(date);
        if (startDate !== null && date !== null) {
            setDisableSearch(false)
        } else {
            setDisableSearch(true)
        }
    }

    const disabledEndDate = (current: dayjs.Dayjs | null) => {
        if (startDate !== null) {
            return current !== null && current.isBefore(startDate);
        }
        return false;
    };

    return (
        <div className='h-screen'>
            <h2 className='text-lg font'>House Report</h2>
            <div className='my-5 flex gap-2 items-end'>
                <div>
                    <p className='text-xs'>start date</p>
                    <DatePicker
                        showTime={{format: 'HH:mm'}}
                        format="YYYY-MM-DD HH:mm"
                        onChange={handleStartDateChange}
                        onOk={handleStartDateChange}
                        value={startDate}
                    />
                </div>
                <div>
                    <p className='text-xs'>end date</p>
                    <DatePicker
                        showTime={{format: 'HH:mm'}}
                        format="YYYY-MM-DD HH:mm"
                        onChange={handleEndDateChange}
                        onOk={handleEndDateChange}
                        disabledDate={disabledEndDate}
                        value={endDate}
                    />
                </div>
                <div>
                    <Button disabled={disableSearch} onClick={fetchDataFromAPI}>Search</Button>
                </div>
                <div>
                    <Button disabled={disableExport} onClick={exportExcel}>Exports</Button>
                </div>
            </div>
            <Table
                columns={columns}
                dataSource={data}
                scroll={{x: 1500, y: 400}}
            />
        </div>
    );
};

export default HouseReport;
