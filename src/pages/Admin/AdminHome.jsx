import React, {useState} from 'react';
import {Avatar, Button, Table} from 'antd'
import TableLayout from "../../components/Table/TableLayout.jsx";
import {useDebounce} from "../../hooks/useDebounce.js";

function AdminHome(){

    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 2,
    });
    const [searchTerm, setSearchTerm] = useState("");
    const debounceSearch = useDebounce(searchTerm);

    const columns = [
        {
            title: 'Name',
            key: 'name',
            render: (_, record) => {
                return <>
                    <Avatar src={"http://localhost:8080/uploads/CasManyopmailcom1767868432260_profileImage.jpg"}
                    style={{width: "40px", height: "40px", display: "inline-block"} }/>
                    <p style={{paddingLeft: "10px" , display: "inline-block"}}> {record.name} </p>
                </>
            }

        },
        {
            title: 'Chinese Score',
            dataIndex: 'chinese',
            sorter: {
                compare: (a, b) => a.chinese - b.chinese,
                multiple: 3,
            },
        },
        {
            title: 'Math Score',
            dataIndex: 'math',
            sorter: {
                compare: (a, b) => a.math - b.math,
                multiple: 2,
            },
        },
        {
            title: 'English Score',
            dataIndex: 'english',
            sorter: {
                compare: (a, b) => a.english - b.english,
                multiple: 1,
            },
        },
        {
            title: "Action",
            key: "action",
            render : (_, record) => {
                return <>
                    <button
                        type="primary"
                        onClick={() => console.log("English Score: ",record.english)} >
                        View</button>
                </>

            }
        }
    ];
    const data = [
        {
            key: '1',
            name: 'John Brown',
            chinese: 98,
            math: 60,
            english: 70,
        },
        {
            key: '2',
            name: 'Jim Green',
            chinese: 98,
            math: 66,
            english: 89,
        },
        {
            key: '3',
            name: 'Joe Black',
            chinese: 98,
            math: 90,
            english: 70,
        },
        {
            key: '4',
            name: 'Jim Red',
            chinese: 88,
            math: 99,
            english: 89,
        },
    ];

    return (
        <>
            <TableLayout
                title ="Admin Home "  isButton = {false} buttonTitle={ ()=> {} }
                pageDetails={pagination} setPageDetails={setPagination}
                loading = {false} total={data.length} searchTerm={searchTerm} setSearchTerm={setSearchTerm}
                columns={columns} data={data}
            />
        </>
    )
}

export default AdminHome