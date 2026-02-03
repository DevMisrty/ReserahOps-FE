import TableHeader from "./TableHeader.jsx";
import StyledTable from "./StyledTable.jsx";
import './table.css'

const TableLayout = ({
    title, isButton, buttonTitle,handlebuttonClick,
    pageDetails, setPageDetails, searchPlaceholder,
    loading, total, searchTerm, setSearchTerm,
    columns, data, buttonClick
                     }) => {



    const onPaginationChange = (pagination) => {
        setPageDetails({
            page: pagination.current , // AntD is 1-based, backend is 0-based
            pageSize: pagination.pageSize
        });
    };

    const paginationConfig = {
        current: pageDetails.page,
        pageSize: pageDetails.pageSize,
        total,
        showSizeChanger: true,
        pageSizeOptions: ['1', '2', '4', '10'],
        showQuickJumper: true,
        showTotal: (total) => `Total ${total} items`,
    };

    return <>
        <TableHeader
            title={title}
            isButton={isButton}
            buttonTitle={buttonTitle}
            handlebuttonClick={handlebuttonClick}/>
        <div className="table-card">
            <div className="search-container">
                <div className="search-input-wrapper">
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="search-btn" onClick={() => buttonClick()}>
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


export default TableLayout;