
async function getFarmerList(){

    var farmer = null;

    await fetch("http://localhost:8080/farmer/list", {
        method: "GET"
    })
    .then(response => {

        if(response.ok){
            return response.json();
        }else{
            console.log("Error to getting farmer list : "+response.status);
        }
        
    }).then(data => {
        farmer = data;
    })

    return farmer;
}

async function createFarmer(farmer){

    await fetch("http://localhost:8080/farmer", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(farmer)
    })
    .then(response => {
        if(response.ok){
            console.log(response.data);

            var toaster = $("#toaster");

            if (toaster.length != 0) {
                if (document.dir != "rtl") {
                    callToaster("toast-top-right", "Farmer added successfully!");
                } else {
                    callToaster("toast-top-left", "Farmer added successfully!");
                }
            }            

        }else{
            console.log("Error to create farmer : "+response.status);
        }
    })

}

async function openFarmerApi(){

    var farmer = null;

    const farmerId = localStorage.getItem("currentFarmer");

    await fetch("http://localhost:8080/farmer/"+farmerId, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if(response.ok){
            
            return response.json();

        }else{
            console.log("Error to create farmer : "+response.status);
        }
    }).then(data => {
        farmer = data;
    })

    return farmer;

}


async function updateFarmer(farmer){

    await fetch("http://localhost:8080/farmer", {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(farmer)
    })
    .then(response => {
        if(response.ok){
            console.log(response.data);

            localStorage.removeItem("currentFarmer");

            var toaster = $("#toaster");

            if (toaster.length != 0) {
                if (document.dir != "rtl") {
                    callToaster("toast-top-right", "Farmer updated successfully!");
                } else {
                    callToaster("toast-top-left", "Farmer updated successfully!");
                }
            }

            window.location.href = "farmer.html";

        }else{
            console.log("Error to update farmer : "+response.status);
        }
    })

}

async function deleteFarmer(farmerId){

    await fetch("http://localhost:8080/farmer?farmerId="+farmerId, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if(response.ok){
            console.log(response.data);

            var toaster = $("#toaster");

            if (toaster.length != 0) {
                if (document.dir != "rtl") {
                    callToaster("toast-top-right", "Farmer deleted successfully!");
                } else {
                    callToaster("toast-top-left", "Farmer deleted successfully!");
                }
            }            

        }else{
            console.log("Error to update farmer : "+response.status);
        }
    })

}