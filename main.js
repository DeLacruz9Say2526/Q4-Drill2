    let temperature = parseFloat(document.getElementById("C").value);
    let humidity = parseFloat(document.getElementById("h").value);

    let HeatIndex = temperature + (0.33 * humidity) - 4;
    ontoggle("heatindex");


function checkHeatIndex() {


    let heatIndexElement = document.getElementById("heatindex");

    if (HeatIndex <= 27) {
        window.alert("heat index:" + HeatIndex + "status: comfortable/cool");
    } 

    else if (HeatIndex >= 28 && HeatIndex <= 32) {
        window.alert("heat index:" + HeatIndex + "status: warm");
    }    

    else if (HeatIndex >= 33 && HeatIndex <= 37) {
        window.alert("heat index:" + HeatIndex + "status: hot");
    }    

    else if (HeatIndex >= 38 && HeatIndex <= 41) {
        window.alert("heat index:" + HeatIndex + "status: very hot/caution");
    }    

    else if (HeatIndex >= 42) {
        window.alert("heat index:" + HeatIndex + "status: extreme heat/danger");
    }    

}
