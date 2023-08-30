import React, {useEffect, useState} from 'react';
import type {MenuProps} from 'antd';
import {Layout, Menu, theme} from 'antd';
import {useNavigate} from "react-router-dom";
import axios from "axios";
import HouseReport from './HouseReport'
import PartReport from "./PartReport";
import WorkSchedule from "./WorkSchedule";
import { fetchToken } from './api/api';

const {Header, Content, Sider} = Layout;
const items: MenuProps['items'] = [
    {
        key: 'house-report',
        label: 'House Report'
        // label: (
        //     <Link to="/house-report">House Report</Link>
        // ),
    },
    {
        key: 'part-report',
        label: 'Part Report'
        // label: (
        //     <Link to="/part-report">Part Report</Link>
        // ),
    },
    {
        key: 'work-schedule',
        label: 'Work Schedule'
        // label: (
        //     <Link to="/work-schedule">Work Schedule</Link>
        // ),
    },
]
const Dashboard: React.FC = () => {
    const storedCurrent = localStorage.getItem('current') || 'house-report';
    const [current, setCurrent] = useState(storedCurrent);
    const { token: {colorBgContainer},} = theme.useToken();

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
        if (await res === false){
            navigate('/login');
        }
    }
    useEffect(() => {
        checkToken();
    }, [])

    return (
        <Layout>
            <Header style={{display: 'flex', alignItems: 'center'}}>
                <p className='text-white text-lg'>Dashboard</p>
                <p className='text-white text-lg'>Dashboard</p>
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