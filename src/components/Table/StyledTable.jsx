import {Table} from "antd";

const StyledTable = ({columns, data, onChange,loading, paginationConfig}) => {
    return (
        <>
            <Table
                columns={columns}
                dataSource={data}
                onChange={onChange}
                pagination={paginationConfig}
                loading={loading}
                rowKey="id" />
        </>
    )
}

export default StyledTable;