import "./CaseForm.css"
import useGetActiveResearcher from "../../hooks/CaseManager/useGetActiveResearcher.js";
import {DownOutlined} from "@ant-design/icons";
import {Button, Dropdown} from "antd";
import {useState} from "react";

const Team = ({handleTeamSubmit , next, back}) => {

    const {  data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage} = useGetActiveResearcher( true);

    const [selectedName, setSelectedName] = useState('Select researcher');
    const [selectedReseracher, setSelectedResearcher] = useState(null);
    const [isOpen, setIsOpen] = useState(false);


    const allResearchers = data?.pages.flatMap(page => page.researchers) || [];
    const menuItems = allResearchers.map(researcher => ({
        key: researcher.id,
        label: `${researcher.name} - ${researcher.email}`,
        value : researcher.email
    }));

    if (isFetchingNextPage) {
        menuItems.push({
            key: 'loading',
            label: '⟳ Loading more...',
            disabled: true, // Can't click it
        });
    }

    const handleScroll = (e) => {
        const { scrollTop, scrollHeight, clientHeight } = e.target;

        // Near bottom? (within 50 pixels)
        const nearBottom = scrollHeight - scrollTop - clientHeight < 50;

        // Load more if: near bottom AND has more data AND not already loading
        if (nearBottom && hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    };

    const handleSelect = (e) => {
        // Find the selected researcher
        const selected = allResearchers.find(r => r.id === e.key);

        // Update button text
        setSelectedName(`${selected.name} - ${selected.email}`);
        setSelectedResearcher(selected);

        // Close dropdown
        setIsOpen(false);

        // Do whatever you want with the selected researcher
        console.log('Selected:', selected);
    };

    console.log(menuItems);

    return (
        <div className="step-content-narrow">
            <div className="input-group">
                <label className="label-text">
                    <span className="required-star">*</span>Researcher
                </label>
                <Dropdown
                    menu={{
                        items: menuItems,
                        onClick: handleSelect,
                    }}
                    trigger={['click']}
                    open={isOpen}
                    onOpenChange={setIsOpen}
                    dropdownRender={(menu) => (
                        <div
                            onScroll={handleScroll}  // Now this works!
                            style={{
                                maxHeight: '300px',
                                overflowY: 'auto',
                            }}
                        >
                            {menu}
                        </div>
                    )}
                >
                    <Button>
                        {selectedName} <DownOutlined />
                    </Button>
                </Dropdown>
            </div>

            <div className="button-footer" style={{ marginTop: '80px' }}>
                <button type="button" onClick={back} className="btn-secondary">
                    Back
                </button>
                <button
                    type="button"
                    onClick={() => {
                        const reserachers = [selectedReseracher.email ];
                        handleTeamSubmit(reserachers);
                        next();
                    }}
                    className="btn-primary"
                >
                    Next
                </button>
            </div>
        </div>
    )
}

export default Team;