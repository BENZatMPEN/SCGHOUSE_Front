import React, {useEffect, useState} from 'react';
import type {MenuProps} from 'antd';
import {Layout, Menu, theme} from 'antd';
import {useNavigate} from "react-router-dom";
import HouseReport from './HouseReport'
import PartReport from "./PartReport";
import WorkSchedule from "./WorkSchedule";
import {fetchToken} from './api/api';

const {Header, Content, Sider} = Layout;
const items: MenuProps['items'] = [
    {
        key: 'house-report',
        label: 'House Report'
    },
    {
        key: 'part-report',
        label: 'Part Report'
    },
    {
        key: 'work-schedule',
        label: 'Work Schedule'
    },
]
const Dashboard: React.FC = () => {
    const storedCurrent = localStorage.getItem('current') || 'house-report';
    const [current, setCurrent] = useState(storedCurrent);
    const {token: {colorBgContainer},} = theme.useToken();

    useEffect(() => {
        localStorage.setItem('current', current);
    }, [current]);

    const onClick: MenuProps['onClick'] = (e) => {
        console.log('click ', e);
        setCurrent(e.key);
    };

    const navigate = useNavigate();


    const checkToken = async () => {
        const res = fetchToken();
        if (!await res) {
            navigate('/login');
        }
    }

    const handleLogout = async () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        navigate('/login');
    }

    useEffect(() => {
        checkToken();
    }, [])

    return (
        <Layout>
            <Header className='flex items-center justify-between'>
                <div>
                    <p className='text-white text-lg'>Dashboard</p>
                </div>
                <div className='cursor-pointer' onClick={handleLogout}>
                    <p className='text-white'>Logout</p>
                </div>
            </Header>
            <Layout>
                <Sider width={200} style={{background: colorBgContainer}}>
                    <Menu
                        onClick={onClick}
                        items={items}
                    />
                </Sider>
                <Layout style={{padding: '0 24px 24px'}}>
                    <Content
                        style={{
                            padding: 24,
                            margin: 0,
                            minHeight: 280,
                            background: colorBgContainer,
                        }}
                    >
                        <div>
                            {current === 'house-report' ? <HouseReport/> : null}
                            {current === 'part-report' ? <PartReport/> : null}
                            {current === 'work-schedule' ? <WorkSchedule/> : null}
                        </div>
                    </Content>
                </Layout>
            </Layout>
        </Layout>
    );
};

export default Dashboard;
