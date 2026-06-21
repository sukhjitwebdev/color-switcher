let randomBtn = document.querySelector('.randomBtn');
let colorInput = document.querySelector('#colorInput');
let applyBtn = document.querySelector('.applyBtn');
let currentColorValue = document.querySelector('.currentColorValue');
let container = document.querySelector('.container');
//console.log(randomBtn, colorInput, applyBtn, currentColorValue);

const colorArray =['red','blue','green','yellow','lightseagreen',
    'cyan','tomato','lightcoral','aqua', 'white','black']

    ///console.log(colorArray.length);

    const generateRandomColor = () => {
        const randomNumber = Math.floor(Math.random() * colorArray.length);        
            return colorArray[randomNumber]
    }
    
    

const changeColor = (color) => {
   container.style.backgroundColor = color;
   currentColorValue.innerText = color ;
    //console.log("change color click hua hai");
}




const handleRandomBtnClick = () => {
    let color = generateRandomColor();
   // console.log(color);
    changeColor(color)
}

const handleApplyBtnClick = () => {
  const color = colorInput.value ;
  changeColor(color);
}


randomBtn.addEventListener('click',handleRandomBtnClick)
applyBtn.addEventListener('click',handleApplyBtnClick)

changeColor('tomato');


