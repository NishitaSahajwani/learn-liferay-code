const getDashboardTables = async ({
    scopeId,
    page = 1,
    pageSize = 10,
    search = '',
    filter = '',
    sort = '',
}) => {
    const params = new URLSearchParams();

    params.append('page', page);
    params.append('pageSize', pageSize);

    if (search.trim()) {
        params.append('search', search.trim());
    }

    if (filter.trim()) {
        params.append('filter', filter);
    }

    if (sort) {
        params.append('sort', sort);
    }

      const currentLang = typeof Liferay !== 'undefined' && Liferay.ThemeDisplay
        ? Liferay.ThemeDisplay.getLanguageId().replace('_', '-')
        : 'en-US';

    const response = await fetch(
        `/o/c/dashboardtables/scopes/${scopeId}?${params.toString()}`,
        {
            method: 'GET',
            credentials: 'include',
            headers: {
                Accept: 'application/json',
                'x-csrf-token': Liferay.authToken,
                'Accept-Language': currentLang,
            },
        }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
    }

    return response.json();
    
};

export default getDashboardTables;