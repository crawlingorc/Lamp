
const lampImage = document.getElementById('lamp'); 
const bodyElement = document.querySelector('body'); 
const lamp_on_src = 'assets/lamp_on.png';
const lamp_off_src = 'assets/lamp_off.png';

let isLampOn = false; 
function toggleLamp() {
    if (isLampOn === false) { 
        lampImage.setAttribute('src', lamp_on_src); 
        lampImage.setAttribute('alt', 'Lâmpada acessa');
        bodyElement.style.background = 'yellow'; 
        isLampOn = true;
    } else {
        lampImage.setAttribute('src', lamp_off_src); 
        lampImage.setAttribute('alt', 'Lâmpada apagada');
        bodyElement.style.background = ''; 
        isLampOn = false;
    }
}
lampImage.addEventListener('click', toggleLamp); 

