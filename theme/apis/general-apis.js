async function getDistrictList(){

    var district = null;

    await fetch("http://localhost:8080/district/list", {
        method: "GET"
    })
    .then(response => {

        if(response.ok){
            return response.json();
        }else{
            console.log("Error to getting district list : "+response.status);
        }
        
    }).then(data => {
        district = data;
    })

    return district;
}

async function getTehsilList(districtId){

    console.log(districtId);
    

    var tehsil = null;

    await fetch("http://localhost:8080/tehsil/list?districtId="+districtId, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {

        if(response.ok){
            return response.json();
        }else{
            console.log("Error to getting tehsil list : "+response.status);
        }
        
    }).then(data => {
        tehsil = data;
    })

    return tehsil;
}