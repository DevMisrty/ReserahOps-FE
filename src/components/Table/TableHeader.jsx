import "./table.css";

const TableHeader = ({title, buttonTitle, isButton,handlebuttonClick}) => {
    return <>
        <header className="header">
            <h1 className="header-title">{title}</h1>

            { isButton && <div className="header-actions">
                <button className="btn-primary" onClick={handlebuttonClick}>
                    <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {buttonTitle}
                </button>
                </div>
            }
        </header>
    </>
}

export default TableHeader;