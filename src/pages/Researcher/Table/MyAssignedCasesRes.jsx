import TableHeader from "../../../components/Table/TableHeader.jsx";
import StyledTable from "../../../components/Table/StyledTable.jsx";
import "../../../components/Table/table.css"
import React, {useEffect, useState} from "react";
import {Button, Space, Tag} from "antd";
import {Link, useNavigate} from "react-router-dom";
import {Edit3Icon, Eye} from "lucide-react";
import {PrivateAxios} from "../../../api/PrivateAxios.js";
import {toast} from "react-toastify";
import {useDebounce} from "../../../hooks/useDebounce.js";

const MyAssignedCases = () => {

    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState("");
    const debounceSearch = useDebounce(searchTerm);
    const [data, setData] = useState([])
    const [total, setTotal] = useState(0)
    const [loading, setLoading] = useState(false)

    const [pageDetails, setPageDetails] = useState({
        page: 1,
        pageSize: 10
    })

    const onPaginationChange = (pagination) => {
        setPageDetails({
            page: pagination.current ,
            pageSize: pagination.pageSize
        });
    };

    const paginationConfig = {
        current: pageDetails.page,
        pageSize: pageDetails.pageSize,
        total,
        showSizeChanger: true,
        pageSizeOptions: ['1', '2', '4', '10', '20', '50', '100'],
        showQuickJumper: true,
        showTotal: (total) => `Total ${total} items`,
    };

    async function getPaginationCase(page, pageSize) {
        const params = {
            page: page,
            limit: pageSize,
        };

        if (debounceSearch?.trim()) {
            params.searchBy = debounceSearch;
        }

        const response = await PrivateAxios.get("rs/cases", { params });

        if (response.status !== 200) {
            toast.error(response.data.message);
            return;
        }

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
                const responseData = await getPaginationCase(
                    pageDetails.page,
                    pageDetails.pageSize
                );

                if (isMounted && responseData) {
                    console.log(responseData);
                    setData(responseData.content);
                    setTotal(responseData.totalElements);
                }
            } catch (err) {
                console.error(err);
            }finally {
                if (isMounted) {
                    setLoading(false); // ✅ stop loading
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [ pageDetails.page, pageDetails.pageSize, debounceSearch]);

    const columns = [
        {
            title:"Case",
            key: "caseName",
            sorter: (a, b) => a.caseName.localeCompare(b.caseName),
            render: (_, record) => (
                <Space>
                    <Link to={`/rs/case/${record.caseId}`}>
                        <span>{record.caseName}</span>
                    </Link>
                </Space>
            ),
        },
        {
            title: "Client Name",
            dataIndex: "clientName",
            key: "clientName",
            sorter: (a, b) => a.clientName.localeCompare(b.clientName),
        },
        {
            title: "Practice Area",
            dataIndex: "practiceArea",
            key: "practiceArea",
            sorter: (a, b) => a.practiceArea.localeCompare(b.practiceArea),
        },
        {
            title:"Researcher",
            key: "researcher",
            sorter: (a, b) => a.researcherName.localeCompare(b.researcherName),
            align: "center",
            render: (_, record) => {
                if(!record.researchers){
                    return <Space> -
                    </Space>
                }

                return <Space>
                    <Link to={`/cm/rs/${record.researcherId}`}>
                        <span>{record.researcherName}</span>
                    </Link>
                </Space>
            }
        },
        {
            title: "Current Stage",
            dataIndex: "currentStage",
            key: "currentStage",
            sorter: (a, b) => a.currentStage.localeCompare(b.currentStage),
        },
        {
            title:"Created On",
            dataIndex: "createdOn",
            key: "createdOn",
        },
        {
            title:"Active Since (Days)",
            key: "activeSince",
            render: (_, render) => {
                const date = new Date(render.createdOn);
                const today = new Date();
                const diffTime = Math.abs(today - date);
                const Days =  Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                return <Tag
                    color={Days < 50 ? "green" : "red"}
                    style={{
                        borderRadius: "20px",
                        padding: "2px 12px",
                        fontWeight: 500
                    }}
                >
                    { `${Days} Days` }
                </Tag>
            }
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space>
                    <Button
                        type="link"
                        onClick={() => {
                            console.log(record.caseId);
                            navigate(`/rs/case/${record.caseId}`);
                        }}
                    >
                        <Eye/>
                    </Button>

                    <Button
                        type="link"
                        danger
                        onClick={() => {
                            console.log(record.caseId)
                            navigate(`/rs/case/edit/${record.caseId}`);
                        }}
                    >
                        <Edit3Icon size={18}/>
                    </Button>
                </Space>
            )
        }
    ]

    return <>
        <TableHeader title="Assigned Cases" isButton={false} buttonTitle="Add New Case" handlebuttonClick={()=>{
            navigate("")
        }}/>
        <div className="table-card">
            <div className="search-container">
                <div className="search-input-wrapper">
                    <input
                        type="text"
                        placeholder="Search for Cases"
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="search-btn" onClick={() => console.log("Search")}>
                        <svg style={{width: '1rem', height: '1rem'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="table-wrapper">
                <StyledTable columns={columns}
                             data={data}
                             onChange={onPaginationChange}
                             loading={loading}
                             paginationConfig={paginationConfig} />
            </div>
        </div>
    </>
}

export default MyAssignedCases;
