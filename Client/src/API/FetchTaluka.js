const FetchTaluka = async (state, district) => {
  console.log(state, district);
  var requestOptions = {
    method: "GET",
    redirect: "follow",
  };
  
  const params = new URLSearchParams();
  if (state) params.append('state', state);
  if (district) params.append('district', district);
  
  const url = params.toString() 
    ? `http://localhost:3000/getTalukas?${params.toString()}`
    : `http://localhost:3000/getTalukas`;
    
  const response = await fetch(url, requestOptions);
  const result = await response.json();
  return result.data || [];
};

export default FetchTaluka;
