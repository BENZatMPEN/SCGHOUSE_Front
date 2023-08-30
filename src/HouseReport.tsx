import { SearchOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import React, { useEffect, useRef, useState } from 'react';
import Highlighter from 'react-highlight-words';
import type { InputRef } from 'antd';
import { Button, Input, Space, Table, DatePicker } from 'antd';
import type { ColumnType, ColumnsType } from 'antd/es/table';
import type { FilterConfirmProps } from 'antd/es/table/interface';
import axios from 'axios';
import 'react-moment';
import dayjs from 'dayjs';
import { fetchToken } from './api/api';
import moment from 'moment';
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

type DataIndex = keyof DataType;


const HouseReport: React.FC = () => {
    const navigate = useNavigate();
    const defaultDate = dayjs();
    const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs | null>(dayjs());
    const [data, setData] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const searchInput = useRef<InputRef>(null);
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
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
            <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={`Search ${dataIndex}`}
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
                    style={{ marginBottom: 8, display: 'block' }}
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
        filterIcon: (filtered: boolean) => (
            <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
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
                    highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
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

    const dateFormat = 'YYYY/MM/DD';
    function fetchDataFromAPI() {
        const token = localStorage.getItem('access_token');
        const config = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            params: {
                selectedDate: selectedDate?.format(dateFormat),
            },
        };

        return axios.get('http://localhost:1880/api/report/house', config)
            .then(response => {
                console.log(response.data.data)
                setData(response.data.data);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                return [];
            });
    }

    const checkToken = async () => {
        const res = fetchToken();
        if (await res === false) {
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


    return (
        <div className='h-screen'>
            <h2 className='text-lg font'>House Report</h2>
            <div className='my-5'>
                <Space>
                    <DatePicker
                        defaultValue={defaultDate}
                        format={dateFormat}
                        onChange={(date) => setSelectedDate(date)}
                    />
                    <Button onClick={fetchDataFromAPI} >Search</Button>
                </Space>
            </div>
            <Table
                columns={columns}
                dataSource={data}
                scroll={{ x: 1500, y: 400 }}
            />
        </div>
    );
};

export default HouseReport;