import "./CaseForm.css"

const CaseFormHeader = () => {
    return (
        <header className="app-header">
            <div className="header-inner">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
                    <div>
                        <nav aria-label="Breadcrumb">
                            <ul className="breadcrumb">
                                <li><a href="#">Open Cases</a></li>
                                <li>/</li>
                                <li className="current">Add</li>
                            </ul>
                        </nav>
                        <h1 className="header-title">Create New Case</h1>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default CaseFormHeader;