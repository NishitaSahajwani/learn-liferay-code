const getCards = async ({ scopeId }) => {
    const response = await fetch(
        `/o/c/cardses/scopes/${scopeId}`,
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
        throw new Error('Failed to fetch cards');
    }

    return response.json();
};

export default getCards;