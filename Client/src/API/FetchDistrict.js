const FetchDistrict = async (state) => {
  console.log(state);
  var requestOptions = {
    method: "GET",
    redirect: "follow",
  };
  const url = state 
    ? `http://localhost:3000/getDistricts?state=${state}`
    : `http://localhost:3000/getDistricts`;
  const response = await fetch(url, requestOptions);
  const result = await response.json();
  return result.data || [];
};

export default FetchDistrict;
