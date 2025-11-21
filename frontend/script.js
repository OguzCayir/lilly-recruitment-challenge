document.addEventListener('DOMContentLoaded', function() {
    fetch('http://localhost:8000/medicines')
        .then(response => response.json())
        .then(data => {
            let html = '';
            
            for (let i = 0; i < data.medicines.length; i++) {
                if (data.medicines[i].name && data.medicines[i].price !== null){ //it has a name and value together
                    html += '<p>' + data.medicines[i].name + ' - £' + data.medicines[i].price + '</p>';
                }
                else{
                    let errorMessage = 'Incomplete data for medicine entry.';
                    if (data.medicines[i].name === null || data.medicines[i].name === ""){ //only because i know data is string. ALso not implementing || on other if statement.
                        errorMessage = 'Unnamed medicine - £' + data.medicines[i].price;
                    } 
                    if (data.medicines[i].price === null){
                        errorMessage = data.medicines[i].name +' - Price not available';
                    }
                    //also didnt consider if both of them are null or empty for simplicity in that case.
                    html += '<p>'+ errorMessage +'</p>'; //we dont have to display anything tbh. we simply flag it.
                }
            }
            
            document.querySelector('main').innerHTML = html;
        });
});

document.getElementById('medicine-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    let formData = new FormData(this); //'this' refers to the form element, i faced bugs without it - 422 unprocessable content

    fetch('http://localhost:8000/create', { //from main py
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data); 
        document.getElementById('medicine-form').reset(); //refresh
        //it doesnt automatically update the list, so we can reload the page or re-fetch the data
        location.reload(); //simple way to refresh the list
    })
});

document.addEventListener('DOMContentLoaded', function () {
    fetch('http://localhost:8000/average') //we said app/average in main.py fastapi
        .then(response => response.json())
        .then(data => {
            document.getElementById('average-value').textContent = data.toFixed(2); //2 decimal places
        });
});