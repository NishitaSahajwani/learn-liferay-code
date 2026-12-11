const getDmsInternals = async () => {
  const response = await fetch(
    '/o/c/dmsinternals/',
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
    throw new Error(
      `Failed to fetch DMS documents: ${response.status}`
    );
  }

  return response.json();
};

export default getDmsInternals;