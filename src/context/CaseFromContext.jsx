import {createContext, useState} from "react";

const CaseFromContext = createContext({})

export const CaseFormProvider = ({children}) => {

    const [caseId, setCaseId] = useState("")

    return <CaseFromContext.Provider value = {{caseId, setCaseId}}>
        {children}
    </CaseFromContext.Provider>
}

export default CaseFromContext;