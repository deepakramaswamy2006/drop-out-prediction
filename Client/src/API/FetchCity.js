const FetchCity = async (state, district, taluka, cityType) => {
  console.log(state, district, taluka);
  var requestOptions = {
    method: "GET",
    redirect: "follow",
  };
  
  const params = new URLSearchParams();
  if (state) params.append('state', state);
  if (district) params.append('district', district);
  if (taluka) params.append('taluka', taluka);
  
  const url = params.toString() 
    ? `http://localhost:3000/getCities?${params.toString()}`
    : `http://localhost:3000/getCities`;
    
  const response = await fetch(url, requestOptions);
  const result = await response.json();
  return result.data || [];
};

export default FetchCity;
