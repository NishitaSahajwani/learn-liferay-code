const getDocumentTypeStats = async ({ scopeId }) => {
    const response = await fetch(
        `/o/c/dashboardtables/scopes/${scopeId}/approved?aggregationTerms=documentType`,
        {
            method: 'GET',
            credentials: 'include',
            headers: {
                Accept: 'application/json',
                'x-csrf-token': Liferay.authToken,
            },
        }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch document type statistics');
    }

    return response.json();
};


const getDocumentStatusStats = async ({ scopeId }) => {
    const response = await fetch(
        `/o/c/dashboardtables/scopes/${scopeId}/approved?aggregationTerms=documentStatus`,
        {
            method: 'GET',
            credentials: 'include',
            headers: {
                Accept: 'application/json',
                'x-csrf-token': Liferay.authToken,
            },
        }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch document status statistics');
    }

    return response.json();
};


export {
    getDocumentTypeStats,
    getDocumentStatusStats,
};