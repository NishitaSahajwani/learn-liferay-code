export async function getDashboardTable() {

    const scopeGroupId = Liferay.ThemeDisplay.getScopeGroupId();

    const response = await fetch(
        `/o/c/dashboardtables/scopes/${scopeGroupId}`,
          {
            method: "GET",
            credentials: "include",
            headers: {
                "Accept": "application/json",
                "x-csrf-token": Liferay.authToken
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch dashboard data");
    }

    return await response.json();
}