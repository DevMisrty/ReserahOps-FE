import {PrivateAxios} from "./PrivateAxios.js";

const createCaseManager = async (multipartFormData) => {
    const response = await PrivateAxios.post(
        "admin/create/casemanager",
        multipartFormData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response;
};

export default createCaseManager;