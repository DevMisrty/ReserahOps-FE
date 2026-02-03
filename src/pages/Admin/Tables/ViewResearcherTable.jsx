import TableLayout from "../../../components/Table/TableLayout.jsx";
import React, {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {PrivateAxios} from "../../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {Avatar, Button, Space, Tag} from "antd";
import {Edit3Icon, Eye} from "lucide-react";
import {useDebounce} from "../../../hooks/useDebounce.js";

const ViewResearcherTable = () => {

    const navigate = useNavigate();

    const [pageDetails, setPageDetails] = useState({
        page: 1,
        pageSize: 10
    })
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const debounceSearch = useDebounce(searchTerm);
    const [data, setData] = useState([]);

    const fetchResearcherData = async (page, pageSize) => {
        const params = {
            page : page,
            limit: pageSize
        }

        if (debounceSearch?.trim()) {
            params.searchBy = debounceSearch;
        }

        const response = await PrivateAxios.get("admin/researcher", {params});
        if(response.status !== 200){
            toast.error(response.data.data.message);
            return;
        }
        console.log(response.data.data);
        return response.data.data;
    }

    useEffect(() => {
        setPageDetails(prev => ({
            ...prev,
            page: 1
        }));
    }, [debounceSearch]);

    useEffect(() => {

        let isMounted = true;
        setLoading(true);

        const fetchData = async () => {
            try {
                const responseData = await fetchResearcherData(
                    pageDetails.page,
                    pageDetails.pageSize
                );

                if (isMounted && responseData) {
                    setData(responseData.content || []);
                    setTotal(responseData.totalElements || 0);
                }
            } catch (err) {
                console.error("Error fetching researcher data:", err);
                toast.error("Failed to load researcher data");
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };
        fetchData();

        return () => {
            isMounted = false;
        };

    }, [pageDetails.page, pageDetails.pageSize, debounceSearch]);

    const columns = [
        {
            title: 'Researcher',
            key: 'Researcher',
            sorter:(a,b) =>  a.name.localeCompare(b.name),
            render: (_, record) => (
                <Space>
                    <Link to={`/admin/rs/${record.id}`}>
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
            title:"Email Address",
            dataIndex: "email",
            key:"email",
            sorter: (a,b) => a.email.localeCompare(b.name)
        },
        {
            title: "Assigned Cases",
            dataIndex: "assignCases",
            key:"assignCases",
            sorter: (a,b) => a.assignCases - b.assignCases
        },
        {
            title: "Experience (IN Years)",
            dataIndex: "experience",
            key:"experience",
        },
        {
            title: 'Status',
            dataIndex: 'active',
            key: 'active',
            sorter:  (a, b) => Number(a.active) - Number(b.active),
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
        }, {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space>
                    <Button
                        type="link"
                        onClick={() => {
                            console.log(record.id);
                            navigate(`/admin/rs/${record.id}`);
                        }}
                    >
                        <Eye />
                    </Button>

                    <Button
                        type="link"
                        danger
                        onClick={() => {
                            console.log(record.id)
                            navigate(`/admin/edit/rs/${record.id}`);
                        }}
                    >
                        <Edit3Icon size={18} />
                    </Button>
                </Space>
            ),
        }
    ]

    return <>
        <TableLayout
            data={data}
            columns={columns}
            total={total}
            searchPlaceholder={"Search for Researcher"}
            setSearchTerm={setSearchTerm}
            setPageDetails={setPageDetails}
            searchTerm={searchTerm}
            pageDetails={pageDetails}
            isButton={true}
            buttonTitle={"Add Researcher"}
            loading={loading}
            title={"Researchers"}
            handlebuttonClick={()=> navigate("/admin/create/rs")} />
    </>
}

export default ViewResearcherTable;