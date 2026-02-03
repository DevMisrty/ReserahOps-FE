import StyledTable from "../../../components/Table/StyledTable.jsx";
import "../../../components/Table/table.css";
import React, {useCallback, useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {Avatar, Button, Space, Tag} from "antd";
import {PrivateAxios} from "../../../api/PrivateAxios.js";
import {Edit3Icon, Eye} from 'lucide-react';
import {toast} from "react-toastify";
import TableHeader from "../../../components/Table/TableHeader.jsx";
import formatDate from "../../../utils/formatData.js";
import TableLayout from "../../../components/Table/TableLayout.jsx";
import {useDebounce} from "../../../hooks/useDebounce.js";

const ViewCaseManTable = () => {

    const [pageDetails, setPageDetails] = useState({
        page: 1,
        pageSize: 5
    });

    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [total, setTotal] = useState(0);
    const [searchTerm, setSearchTerm] = useState("");
    const debounceSearch = useDebounce(searchTerm);

    const getPaginationCaseManager = async (page, pagesize) => {
        const params = {
            page: page,
            limit: pagesize,
        };

        if (debounceSearch?.trim()) {
            params.searchBy = debounceSearch;
        }

        const response = await PrivateAxios.get("admin/casemanager", { params });

        if (response.status !== 200) {
            toast.error(response.data.message);
            return;
        }

        return response.data.data; // assuming Spring Page response
    };

    useEffect(() => {
        setPageDetails(prev => ({
            ...prev,
            page: 1
        }));
    }, [debounceSearch]);

    const buttonClick = useCallback(() => {
        console.log("Search");
    }, []);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);

        const fetchData = async () => {

            try {
                const responseData = await getPaginationCaseManager(
                    pageDetails.page,
                    pageDetails.pageSize
                );

                if (isMounted && responseData) {
                    console.log(responseData);
                    setData(responseData.content);
                    console.log("Data is, ", data);
                    setTotal(responseData.totalElements);
                }
            } catch (err) {
                console.error(err);
            }finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [pageDetails.page, pageDetails.pageSize, debounceSearch, buttonClick]);

    const columns = [
        {
            title: 'CaseManager',
            key: 'CaseManager',
            sorter:(a,b) =>  a.name.localeCompare(b.name),
            render: (_, record) => (
                <Space>
                    <Link to={`/admin/cm/${record.id}`}>
                        <Avatar
                            src={`http://localhost:8080/uploads/${record.file}`}
                            alt={record.name}
                        />
                        <span>{record.name}</span>
                    </Link>
                </Space>
            ),
        },

        {
            title: 'Assigned Cases',
            dataIndex: 'assignCases',
            key: 'assignCases',
            sorter: (a, b) => a.assignCases - b.assignCases,
            align: 'center',
        },

        {
            title: 'Last Login',
            dataIndex: 'lastLogin',
            key: 'lastLogin',
            sorter: (a, b) => new Date(a.lastLogin) - new Date(b.lastLogin),
            render: (value) => value ? formatDate(value) : '—',
        },

        {
            title: 'Status',
            dataIndex: 'isActive',
            key: 'isActive',
            sorter:  (a, b) => Number(a.isActive) - Number(b.isActive),
            render: (value) => <Tag
                color={value ? "green" : "red"}
                style={{
                    borderRadius: "20px",
                    padding: "2px 12px",
                    fontWeight: 500
                }}
            >
                {value ? 'Active' : 'Inactive'}
            </Tag>
        },

        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space>
                    <Button
                        type="link"
                        onClick={() => {
                            console.log(record.id);
                            navigate(`/admin/cm/${record.id}`);
                        }}
                    >
                        <Eye />
                    </Button>

                    <Button
                        type="link"
                        danger
                        onClick={() => {
                            console.log(record.id)
                            navigate(`/admin/edit/cm/${record.id}`);
                        }}
                    >
                        <Edit3Icon size={18} />
                    </Button>
                </Space>
            ),
        }
    ]

    function handleButtonClick () {
        navigate("/admin/create/cm");
    }

    return <>
        <TableLayout
            title ="CaseManagers "  isButton = {true} buttonTitle={"Add CaseManager"}
            buttonClick = {buttonClick}
            searchPlaceholder={"Search for CaseManager"}
            handlebuttonClick={handleButtonClick}
            pageDetails={pageDetails} setPageDetails={setPageDetails}
            loading = {loading} total={total} searchTerm={searchTerm} setSearchTerm={setSearchTerm}
            columns={columns} data={data}
        />
    </>
}

export default ViewCaseManTable;
